import { showToast } from './toast.js';

export async function copyToClipboard(text, successMessage = 'Copied!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage, 'success');
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      showToast(successMessage, 'success');
      return true;
    } catch (e) {
      showToast('Failed to copy', 'error');
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}
