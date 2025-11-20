// DOM Elements
const inputs = {
  imageUrl: document.getElementById('image-url'),
  name: document.getElementById('name'),
  jobTitle: document.getElementById('job-title'),
  bio: document.getElementById('bio')
};

const previews = {
  image: document.getElementById('preview-image'),
  name: document.getElementById('preview-name'),
  job: document.getElementById('preview-job'),
  bio: document.getElementById('preview-bio')
};

// Update profile card in real-time
function updateProfile() {
  // ✅ Name & Job — direct text update
  previews.name.textContent = inputs.name.value.trim() || 'Your Name';
  previews.job.textContent = inputs.jobTitle.value.trim() || 'Job Title';
  previews.bio.textContent = inputs.bio.value.trim() || 'Write a short bio...';

  // ✅ Image — handle loading & fallback
  const url = inputs.imageUrl.value.trim();
  const img = previews.image;

  if (!url) {
    // Use UI Avatars fallback (first letter of name)
    const firstLetter = (inputs.name.value.trim() || 'A')[0].toUpperCase();
    img.src = `https://ui-avatars.com/api/?name=${firstLetter}&background=81d4fa&color=333333&size=400`;
    img.style.opacity = '1';
    return;
  }

  img.style.opacity = '0';
  const loader = new Image();
  loader.onload = () => {
    img.src = url;
    img.style.opacity = '1';
  };
  loader.onerror = () => {
    const firstLetter = (inputs.name.value.trim() || 'A')[0].toUpperCase();
    img.src = `https://ui-avatars.com/api/?name=${firstLetter}&background=81d4fa&color=333333&size=400`;
    img.style.opacity = '1';
  };
  loader.src = url;
}

Object.values(inputs).forEach(input => {
  input.addEventListener('input', updateProfile);
  input.addEventListener('paste', () => setTimeout(updateProfile, 10));
});
updateProfile();