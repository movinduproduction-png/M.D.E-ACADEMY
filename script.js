let user = "";

// LOAD DATA WHEN PAGE OPENS
window.onload = function() {
    const savedUser = localStorage.getItem('mde_user');
    const savedPosts = localStorage.getItem('mde_posts');

    if (savedUser) {
        applyLoginUI(savedUser);
    }

    if (savedPosts) {
        document.getElementById('discussion-feed').innerHTML = savedPosts;
    }
};

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active-section'));
    document.getElementById(id + '-section').classList.add('active-section');
    
    // Toggle hero visibility
    const hero = document.getElementById('hero-header');
    if(hero) hero.style.display = (id === 'home') ? 'block' : 'none';
}

function toggleModal() {
    const m = document.getElementById('signin-modal');
    m.style.display = (m.style.display === 'flex') ? 'none' : 'flex';
}

function handleLogin() {
    const name = document.getElementById('userName').value;
    if(!name) return alert("Please enter your name!");
    
    localStorage.setItem('mde_user', name); 
    applyLoginUI(name);
    alert("Login successful! Welcome to M.D.E Academy.");
    toggleModal();
}

function applyLoginUI(name) {
    user = name;
    const authBtn = document.getElementById('navAuth');
    authBtn.innerHTML = '<i class="fas fa-user-circle"></i> ' + name.toUpperCase();
    authBtn.classList.add('logged-in');
    
    // Unlock Vault and Discussions
    document.getElementById('vault-locked').style.display = "none";
    document.getElementById('vault-content').style.display = "grid";
}

// DISCUSSION LOGIC
function openPostBox() {
    if(!user) return alert("Please Sign In to start a discussion!");
    document.getElementById('post-box').style.display = "block";
}

function submitPost() {
    const text = document.getElementById('postText').value;
    if(!text) return;
    
    const feed = document.getElementById('discussion-feed');
    const post = document.createElement('div');
    post.className = 'card';
    post.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong>${user}</strong>
            <button onclick="this.parentElement.parentElement.remove(); saveAllPosts();" style="background:none; border:none; color:red; cursor:pointer; font-size:12px;">Delete</button>
        </div>
        <p style="margin:0; color:#ccc;">${text}</p>
    `;
    
    feed.prepend(post);
    document.getElementById('postText').value = "";
    document.getElementById('post-box').style.display = "none";
    
    saveAllPosts();
}

function saveAllPosts() {
    const feedContent = document.getElementById('discussion-feed').innerHTML;
    localStorage.setItem('mde_posts', feedContent);
}