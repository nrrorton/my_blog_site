// API Base Path
const API_BASE = window.location.pathname.includes('/blog/') 
    ? window.location.origin + '/blog'
    : '/blog';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadBlogPosts();
    setupFormValidation();
});

// Switch between views
function showView(view) {
    // Hide all sections
    document.getElementById('viewSection').classList.remove('active');
    document.getElementById('createSection').classList.remove('active');
    document.getElementById('detailSection').classList.remove('active');

    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    // Show selected section and update nav
    switch(view) {
        case 'view':
            document.getElementById('viewSection').classList.add('active');
            document.getElementById('viewBtn').classList.add('active');
            loadBlogPosts();
            break;
        case 'create':
            document.getElementById('createSection').classList.add('active');
            document.getElementById('createBtn').classList.add('active');
            resetForm();
            break;
        case 'detail':
            document.getElementById('detailSection').classList.add('active');
            break;
    }
}

// Load all blog posts
function loadBlogPosts() {
    const blogPostsList = document.getElementById('blogPostsList');
    const emptyMessage = document.getElementById('emptyMessage');
    
    blogPostsList.innerHTML = '<div class="spinner"></div> Loading posts...';

    fetch(`${API_BASE}/list`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to load posts');
            return response.json();
        })
        .then(posts => {
            if (posts.length === 0) {
                blogPostsList.innerHTML = '';
                emptyMessage.style.display = 'block';
            } else {
                emptyMessage.style.display = 'none';
                blogPostsList.innerHTML = '';
                posts.forEach(post => {
                    const card = createBlogCard(post);
                    blogPostsList.appendChild(card);
                });
            }
        })
        .catch(error => {
            console.error('Error loading posts:', error);
            blogPostsList.innerHTML = '<p class="error-message">Error loading blog posts. Please try again later.</p>';
        });
}

// Create blog card element
function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    const createdDate = formatDate(post.createdAt);
    const shortContent = post.content.length > 150 
        ? post.content.substring(0, 150) + '...' 
        : post.content;

    card.innerHTML = `
        <h3>${escapeHtml(post.title)}</h3>
        <div class="meta">
            <span class="author">By ${escapeHtml(post.author)}</span>
            <span class="date">${createdDate}</span>
        </div>
        <div class="preview">${escapeHtml(shortContent)}</div>
        <div class="actions">
            <button class="read-btn" onclick="viewBlogPost(${post.id})">Read More</button>
            <button class="edit-btn" onclick="openEditModal(${post.id})">Edit</button>
            <button class="delete-btn" onclick="deleteBlogPost(${post.id})">Delete</button>
        </div>
    `;

    return card;
}

// View full blog post
function viewBlogPost(id) {
    const detail = document.getElementById('postDetail');
    detail.innerHTML = '<div class="spinner"></div> Loading...';

    fetch(`${API_BASE}/details?id=${id}`)
        .then(response => {
            if (!response.ok) throw new Error('Post not found');
            return response.json();
        })
        .then(post => {
            const createdDate = formatDate(post.createdAt);
            const updatedDate = formatDate(post.updatedAt);

            detail.innerHTML = `
                <h2>${escapeHtml(post.title)}</h2>
                <div class="detail-meta">
                    <span><strong>By:</strong> ${escapeHtml(post.author)}</span>
                    <span><strong>Published:</strong> ${createdDate}</span>
                    ${post.createdAt !== post.updatedAt ? `<span><strong>Updated:</strong> ${updatedDate}</span>` : ''}
                </div>
                <div class="detail-content">${escapeHtml(post.content)}</div>
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="openEditModal(${post.id})">Edit Post</button>
                    <button class="btn btn-secondary" onclick="deleteBlogPost(${post.id})">Delete Post</button>
                    <button class="btn btn-secondary" onclick="showView('view')">Back to Posts</button>
                </div>
            `;
            showView('detail');
        })
        .catch(error => {
            console.error('Error loading post:', error);
            detail.innerHTML = '<p class="error-message">Error loading blog post.</p>';
        });
}

// Handle form submission for creating post
function handleFormSubmit(event) {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    const author = document.getElementById('author').value.trim();
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    if (!title || !content || !author) {
        showFormMessage('Please fill in all required fields', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating...';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('author', author);

    fetch(`${API_BASE}/create`, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showFormMessage('Blog post created successfully!', 'success');
            resetForm();
            setTimeout(() => {
                showView('view');
                loadBlogPosts();
            }, 1500);
        } else {
            showFormMessage(data.error || 'Failed to create blog post', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showFormMessage('Error creating blog post. Please try again.', 'error');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Post';
    });
}

// Open edit modal
function openEditModal(id) {
    const modal = document.getElementById('editModal');
    
    fetch(`${API_BASE}/details?id=${id}`)
        .then(response => response.json())
        .then(post => {
            document.getElementById('editId').value = post.id;
            document.getElementById('editTitle').value = post.title;
            document.getElementById('editAuthor').value = post.author;
            document.getElementById('editContent').value = post.content;
            
            modal.classList.add('active');
        })
        .catch(error => {
            console.error('Error loading post:', error);
            alert('Error loading post for editing');
        });
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

// Handle edit form submission
function handleEditSubmit(event) {
    event.preventDefault();

    const id = document.getElementById('editId').value;
    const title = document.getElementById('editTitle').value.trim();
    const content = document.getElementById('editContent').value.trim();
    const author = document.getElementById('editAuthor').value.trim();

    if (!title || !content || !author) {
        alert('Please fill in all required fields');
        return;
    }

    const formData = new FormData();
    formData.append('id', id);
    formData.append('title', title);
    formData.append('content', content);
    formData.append('author', author);
    formData.append('_method', 'PUT');

    fetch(`${API_BASE}/edit`, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Blog post updated successfully!');
            closeEditModal();
            loadBlogPosts();
            if (document.getElementById('viewSection').classList.contains('active')) {
                showView('view');
            }
        } else {
            alert(data.error || 'Failed to update blog post');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error updating blog post. Please try again.');
    });
}

// Delete blog post
function deleteBlogPost(id) {
    if (!confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
        return;
    }

    fetch(`${API_BASE}/delete?id=${id}&_method=DELETE`, {
        method: 'POST'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Blog post deleted successfully!');
            loadBlogPosts();
            showView('view');
        } else {
            alert(data.error || 'Failed to delete blog post');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error deleting blog post. Please try again.');
    });
}

// Reset form
function resetForm() {
    document.getElementById('blogForm').reset();
    document.getElementById('formMessage').innerHTML = '';
    document.getElementById('formTitle').textContent = 'Create New Blog Post';
    document.getElementById('submitBtn').textContent = 'Create Post';
}

// Show form message
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.className = `message ${type}`;
    formMessage.textContent = message;
}

// Setup form validation
function setupFormValidation() {
    const form = document.getElementById('blogForm');
    form.addEventListener('input', function() {
        document.getElementById('formMessage').innerHTML = '';
    });
}

// Utility function to escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Format date
function formatDate(dateString) {
    try {
        const date = new Date(dateString.replace(' ', 'T'));
        
        // Check if date is valid
        if (isNaN(date.getTime())) {
            return dateString;
        }

        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    } catch (e) {
        return dateString;
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeEditModal();
    }
}
