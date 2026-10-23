---
layout: default
title: Guestbook
navbar_title: Guestbook
i18n_title: guestbook.title
---

<div class="row mt-4">
    <div class="col">
        <section class="card border-0 shadow-sm bg-white" aria-labelledby="guestbook-title">
            <div class="card-body">
                <h1 id="guestbook-title" class="card-title h4">
                    <i class="fas fa-comments" aria-hidden="true"></i> <span data-i18n="guestbook.title">Guestbook</span>
                </h1>
                <p data-i18n="guestbook.intro">Say hello, share an idea, or start a conversation about research.</p>
                <p class="text-muted small" data-i18n="guestbook.login_note">Comments are public. Sign in with GitHub to join the conversation.</p>
                <div class="mb-4">
                    <a href="https://github.com/{{ site.giscus.repo }}/discussions" class="btn btn-outline-primary mr-2 mb-2" target="_blank" rel="noopener noreferrer" data-i18n="guestbook.github">Open discussions on GitHub</a>
                    <a href="mailto:{{ site.data.profile.email }}" class="btn btn-outline-secondary mb-2" data-i18n="guestbook.email">Contact me by email</a>
                </div>
                {% if site.giscus.enabled and site.giscus.installed and site.giscus.category_id != "" %}
                <p class="guestbook-status" data-guestbook-status role="status" data-i18n="guestbook.loading">Loading comments…</p>
                <div class="giscus" aria-label="Comments"></div>
                <script id="guestbook-config" type="application/json">{{ site.giscus | jsonify }}</script>
                <noscript><p>Enable JavaScript to read comments here, or use the GitHub link above. / 请启用 JavaScript，或通过上方 GitHub 链接留言。</p></noscript>
                {% else %}
                <p class="guestbook-status" data-i18n="guestbook.unavailable">Comments are available through the GitHub link above. You can also reach me by email.</p>
                {% endif %}
            </div>
        </section>
    </div>
</div>
