const form = document.getElementById('post_form');
const mural = document.getElementById('mural_posts');


// Carrega textos salvos
function getPosts() {

    const posts = localStorage.getItem('cesurasPosts');

    return posts ? JSON.parse(posts) : [];

}


// Salva textos
function savePosts(posts) {

    localStorage.setItem(
        'cesurasPosts',
        JSON.stringify(posts)
    );

}


// Cria o card de um texto
function createPost(post) {

    const article = document.createElement('article');

    article.classList.add('mural-card');

    article.innerHTML = `

        <span class="card-type">
            ${escapeHTML(post.type)}
        </span>

        <h3>
            ${escapeHTML(post.title)}
        </h3>

        <p>
            ${escapeHTML(post.content)}
        </p>

        <span class="author">
            — ${escapeHTML(post.author)}
        </span>

    `;

    return article;

}


// Evita que HTML seja inserido no texto
function escapeHTML(text) {

    const div = document.createElement('div');

    div.textContent = text;

    return div.innerHTML;

}


// Mostra os posts
function renderPosts() {

    const posts = getPosts();

    mural.innerHTML = '';

    posts.forEach(post => {

        const card = createPost(post);

        mural.appendChild(card);

    });

}


// Envio do formulário
form.addEventListener('submit', function (event) {

    event.preventDefault();


    const author =
        document.getElementById('author').value.trim();

    const title =
        document.getElementById('title').value.trim();

    const type =
        document.getElementById('type').value;

    const content =
        document.getElementById('content').value.trim();


    if (!author || !title || !content) {

        alert('Preencha todos os campos.');

        return;

    }


    const post = {

        author: author,

        title: title,

        type: type,

        content: content,

        date: new Date().toISOString()

    };


    const posts = getPosts();


    posts.unshift(post);


    savePosts(posts);


    form.reset();


    renderPosts();


    document
        .getElementById('mural_posts')
        .scrollIntoView({
            behavior: 'smooth'
        });

});


// Inicializa
renderPosts();