const inputUser = document.querySelector('#input');
const userImg = document.querySelector('.main-info');
const search = document.getElementById('search');
const bio = document.querySelector('#bio');
const repos = document.querySelector('#repo');
const followers = document.querySelector('#followers');
const following = document.querySelector('#following');
const statusMsg = document.getElementById('statusMsg');

const fetchUser = async (username) => {
  statusMsg.textContent = 'Loading profile...';
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
    const jsonData = await res.json();
    if (!res.ok || jsonData.message === 'Not Found') {
      statusMsg.textContent = 'User not found. Please check the username.';
      return;
    }

    const displayName = jsonData.name || jsonData.login;
    userImg.innerHTML = '';

    const img = document.createElement('img');
    img.src = jsonData.avatar_url;
    img.alt = `${displayName} avatar`;
    img.id = 'prof-img';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'name';
    nameSpan.id = 'name';
    nameSpan.textContent = displayName;

    const userLink = document.createElement('a');
    userLink.href = jsonData.html_url;
    userLink.target = '_blank';
    userLink.rel = 'noopener noreferrer';
    userLink.id = 'username';
    userLink.textContent = `@${jsonData.login}`;

    userImg.append(img, nameSpan, userLink);
    bio.textContent = jsonData.bio || 'No bio available.';
    repos.textContent = jsonData.public_repos;
    followers.textContent = jsonData.followers;
    following.textContent = jsonData.following;
    statusMsg.textContent = '';
  } catch (err) {
    console.error('GitHub fetch error:', err);
    statusMsg.textContent = 'Unable to fetch profile right now. Try again later.';
  }
};

const getUser = () => {
  const username = inputUser.value.trim();
  if (username.length === 0) {
    statusMsg.textContent = 'Please enter a valid GitHub username.';
    return;
  }
  fetchUser(username);
  inputUser.value = '';
};

search.addEventListener('click', getUser);
inputUser.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') getUser();
});

fetchUser('Rajeevkumar786');
