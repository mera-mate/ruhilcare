(function () {
 var slug = document.body.dataset.blogSlug;
 if (!slug || !window.RuhilBlog) return;

 var post = RuhilBlog.posts.find(function (p) { return p.slug === slug; });
 var content = RuhilBlog.content[slug];
 if (!post || !content) {
 document.getElementById("blog-article-root").innerHTML =
 '<div class="container-prose py-24 text-center">' +
 '<div class="text-xs uppercase tracking-[0.2em] text-accent">404</div>' +
 '<h1 class="mt-3 font-display text-4xl text-primary">Article not found</h1>' +
 '<p class="mt-4 text-foreground/75">The post you\'re looking for may have been moved or removed.</p>' +
 '<a href="../blog.html" class="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground">' +
 '<i data-lucide="arrow-left" class="h-4 w-4"></i> Back to all articles</a></div>';
 if (window.lucide) lucide.createIcons();
 return;
 }

 document.title = post.title + " — Ruhil Care";
 var meta = document.querySelector('meta[name="description"]');
 if (meta) meta.setAttribute("content", post.excerpt);

 function esc(s) {
 return String(s)
 .replace(/&/g, "&amp;")
 .replace(/</g, "&lt;")
 .replace(/>/g, "&gt;")
 .replace(/"/g, "&quot;");
 }

 var sectionsHtml = content.sections.map(function (section) {
 var html = '<section class="mt-12">';
 if (section.heading) {
 html += '<h2 class="font-display text-3xl text-primary md:text-4xl">' + esc(section.heading) + '</h2>';
 }
 section.paragraphs.forEach(function (p) {
 html += '<p class="mt-5 text-base leading-relaxed text-foreground/80 md:text-lg">' + esc(p) + '</p>';
 });
 if (section.list && section.list.length) {
 html += '<ul class="mt-6 space-y-3">';
 section.list.forEach(function (item) {
 html += '<li class="flex gap-3 rounded-xl border border-border bg-card px-5 py-3 text-foreground/85">' +
 '<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span><span>' + esc(item) + '</span></li>';
 });
 html += '</ul>';
 }
 html += '</section>';
 return html;
 }).join("");

 var related = RuhilBlog.posts.filter(function (p) { return p.slug !== slug; }).slice(0, 3);
 var relatedHtml = related.map(function (p) {
 return '<a href="' + esc(p.slug) + '.html" class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform hover:-translate-y-0.5">' +
 '<div class="relative aspect-[16/10] overflow-hidden bg-muted">' +
 '<img src="../../assets/images/' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">' +
 '<div class="absolute inset-0 bg-black/25"></div></div>' +
 '<div class="flex flex-1 flex-col p-6">' +
 '<h3 class="font-display text-lg leading-snug text-primary">' + esc(p.title) + '</h3>' +
 '<span class="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">Read article <i data-lucide="arrow-right" class="h-4 w-4"></i></span>' +
 '</div></a>';
 }).join("");

 document.getElementById("blog-article-root").innerHTML =
 '<header class="bg-gradient-warm"><div class="container-prose py-14 md:py-20">' +
 '<a href="../blog.html" class="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">' +
 '<i data-lucide="arrow-left" class="h-4 w-4"></i> All articles</a>' +
 '<div class="mt-6 text-xs uppercase tracking-[0.2em] text-accent">Article</div>' +
 '<h1 class="mt-3 max-w-4xl font-display text-4xl leading-tight text-primary md:text-5xl lg:text-6xl">' + esc(post.title) + '</h1>' +
 '<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/70">' +
 '<span class="inline-flex items-center gap-2"><i data-lucide="user" class="h-4 w-4 text-accent"></i>' +
 esc(content.author) + ' · <span class="text-muted-foreground">' + esc(content.role) + '</span></span>' +
 '<span class="inline-flex items-center gap-2"><i data-lucide="calendar-days" class="h-4 w-4 text-accent"></i>' +
 '<time datetime="' + esc(content.date) + '">' + esc(content.dateLabel) + '</time></span>' +
 '<span class="inline-flex items-center gap-2"><i data-lucide="clock" class="h-4 w-4 text-accent"></i>' + esc(content.readTime) + '</span>' +
 '</div></div></header>' +
 '<div class="container-prose -mt-4 md:-mt-8"><div class="relative overflow-hidden rounded-3xl border border-border shadow-card">' +
 '<img src="../../assets/images/' + esc(post.image) + '" alt="' + esc(post.title) + '" class="aspect-[16/8] w-full object-cover">' +
 '<div class="absolute inset-0 bg-black/25"></div></div></div>' +
 '<div class="container-prose py-14 md:py-20"><div class="grid gap-12 lg:grid-cols-[1fr_280px]">' +
 '<div class="max-w-3xl">' +
 '<p class="font-display text-2xl leading-relaxed text-primary md:text-[1.6rem] seo-speakable">' + esc(content.intro) + '</p>' +
 sectionsHtml +
 '<div class="mt-14 rounded-2xl border border-accent/30 bg-accent/10 p-7">' +
 '<div class="text-xs uppercase tracking-[0.2em] text-accent">Next step</div>' +
 '<p class="mt-2 font-display text-xl text-primary md:text-2xl">' + esc(content.takeaway) + '</p>' +
 '<a href="../register-interest.html" class="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-card transition-transform hover:-translate-y-0.5">' +
 'Register your interest <i data-lucide="arrow-right" class="h-4 w-4"></i></a></div>' +
 '<div class="mt-12 border-t border-border pt-8">' +
 '<a href="../blog.html" class="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">' +
 '<i data-lucide="arrow-left" class="h-4 w-4"></i> Back to all articles</a></div></div>' +
 '<aside class="lg:sticky lg:top-24 lg:self-start">' +
 '<div class="rounded-2xl border border-border bg-card p-6 shadow-card">' +
 '<div class="text-xs uppercase tracking-[0.2em] text-accent">Written by</div>' +
 '<div class="mt-2 font-display text-lg text-primary">' + esc(content.author) + '</div>' +
 '<div class="text-sm text-muted-foreground">' + esc(content.role) + '</div>' +
 '<p class="mt-4 text-sm text-foreground/75">Part of the Ruhil Care team supporting NDIS participants across NSW.</p></div>' +
 '<div class="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground shadow-card">' +
 '<div class="text-xs uppercase tracking-[0.2em] opacity-70">Talk to us</div>' +
 '<div class="mt-2 font-display text-xl">Have questions about your plan?</div>' +
 '<a href="../register-interest.html" class="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">Get in touch</a>' +
 '</div></aside></div></div>' +
 '<section class="border-t border-border bg-cream/40"><div class="container-prose py-16">' +
 '<div class="text-xs uppercase tracking-[0.2em] text-accent">Keep reading</div>' +
 '<h2 class="mt-2 font-display text-3xl text-primary md:text-4xl">More from the blog</h2>' +
 '<div class="mt-8 grid gap-7 md:grid-cols-3" id="blog-related">' + relatedHtml + '</div></div></section>';

 if (window.lucide) lucide.createIcons();
})();
