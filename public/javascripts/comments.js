document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('comment-form');
  const submitBtn = document.getElementById('submit-btn');
  const errorBanner = document.getElementById('error-banner');
  const commentsList = document.getElementById('comments-list');
  const paginationControls = document.getElementById('pagination-controls');

  function showError(msg) {
    errorBanner.textContent = msg;
    errorBanner.style.display = 'block';
  }

  function clearError() {
    errorBanner.textContent = '';
    errorBanner.style.display = 'none';
  }

  async function loadComments(page = 1) {
    try {
      const res = await fetch(`/api/comments?page=${page}`);
      if (!res.ok) throw new Error('Failed to load comments.');
      const data = await res.json();
      
      commentsList.innerHTML = data.comments.map(c => `
        <article class="comment-card" style="margin-bottom: 1rem;">
          <h3>${c.author} <small style="font-weight:normal; font-size:0.85rem; color:#666;">• ${c.formattedDate}</small></h3>
          <p>${c.content}</p>
        </article>
      `).join('') || '<p>No comments yet. Be the first!</p>';

      paginationControls.innerHTML = '';
      for (let i = 1; i <= data.totalPages; i++) {
        paginationControls.innerHTML += `
          <button class="btn-primary" ${i === page ? 'disabled' : ''} onclick="changePage(${i})">${i}</button>
        `;
      }
    } catch (err) {
      showError('Unable to connect to server.');
    }
  }

  window.changePage = (p) => loadComments(p);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Posting...';

    const author = document.getElementById('author').value;
    const content = document.getElementById('content').value;

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Server error.');

      form.reset();
      loadComments(1);
    } catch (err) {
      showError(err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Post Comment';
    }
  });

  loadComments(1);
});