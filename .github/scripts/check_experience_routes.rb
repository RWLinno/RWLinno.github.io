require 'nokogiri'
require 'uri'

site = File.expand_path(ARGV.fetch(0, '_site'))

def assert(condition, message)
  abort "Experience route check failed: #{message}" unless condition
end

def load_page(site, relative_path)
  path = File.join(site, relative_path)
  assert(File.file?(path), "missing #{relative_path}; a directory URL needs index.html")
  Nokogiri::HTML(File.read(path))
end

entry = load_page(site, 'experiences/index.html')
assert(entry.at_css('html')['lang'] == 'en', 'entry must default to English')
assert(entry.at_css('a.nav-link[aria-current="page"]')['href'] == '/experiences/', 'navigation must use the canonical route')
assert(entry.at_css('[data-lang-content="en"]') && entry.at_css('[data-lang-content="zh"]'), 'bilingual entry content missing')

pages = [entry]
%w[knowin bytedance].each do |name|
  route = "/experiences/#{name}/"
  assert(entry.css("a.byte-experience-entry[href='#{route}']").length == 1, "missing or duplicate #{name} card")
  detail = load_page(site, "experiences/#{name}/index.html")
  assert(detail.at_css('a.back-link')['href'] == '/experiences/', "#{name} return link must use the canonical route")
  assert(detail.css('a[href="/experiences/"]').length >= 2, "#{name} footer return link missing")
  pages << detail
end

legacy = load_page(site, 'experiences.html')
canonical = legacy.at_css('link[rel="canonical"]')
refresh = legacy.at_css('meta[http-equiv="refresh"]')
assert(canonical && URI(canonical['href']).path == '/experiences/', 'legacy .html URL must point to /experiences/')
assert(refresh && refresh['content'].include?(canonical['href']), 'legacy redirect must work without JavaScript')

# Check actual build files, not a dev server's extensionless-path fallback.
pages.each do |page|
  page.css('a[href^="/experiences"], link[rel="stylesheet"], script[src]').each do |element|
    url = element['href'] || element['src']
    next unless url.start_with?('/') && !url.start_with?('//')
    path = URI(url).path
    relative = path.delete_prefix('/')
    target = File.join(site, relative)
    if path.end_with?('/')
      assert(File.file?(File.join(target, 'index.html')), "directory link has no index: #{path}")
    else
      assert(File.file?(target), "missing asset or legacy page: #{path}")
    end
  end
end

sitemap = Nokogiri::XML(File.read(File.join(site, 'sitemap.xml')))
sitemap.remove_namespaces!
routes = sitemap.css('loc').map { |loc| URI(loc.text).path }
assert(routes.include?('/experiences/'), 'canonical entry missing from sitemap')
assert(!routes.include?('/experiences'), 'non-canonical entry retained in sitemap')
puts 'Experience routes passed: canonical directory index, legacy redirect, two cards, return links, bilingual entry and assets.'
