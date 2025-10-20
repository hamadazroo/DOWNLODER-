const urlInput = document.getElementById('urlInput');
const typeSelect = document.getElementById('typeSelect');
const qualitySelect = document.getElementById('qualitySelect');
const downloadBtn = document.getElementById('downloadBtn');
const statusMessage = document.getElementById('statusMessage');
const statusText = document.getElementById('statusText');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const downloadFileBtn = document.getElementById('downloadFileBtn');

let downloadUrl = '';

downloadBtn.addEventListener('click', async () => {
    const url = urlInput.value.trim();
    
    if (!url) {
        showError('الرجاء إدخال رابط صحيح');
        return;
    }

    hideAllMessages();
    showStatus('جاري التحميل... قد يستغرق بضع دقائق');
    downloadBtn.disabled = true;
    downloadBtn.innerHTML = '<div class="loading ml-2"></div> جاري التحميل...';

    try {
        const response = await fetch('/api/download', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                url: url,
                type: typeSelect.value,
                quality: qualitySelect.value
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            downloadUrl = data.downloadUrl;
            hideAllMessages();
            showSuccess();
        } else {
            throw new Error(data.error || 'فشل التحميل');
        }
    } catch (error) {
        console.error('Error:', error);
        hideAllMessages();
        showError(error.message || 'حدث خطأ أثناء التحميل. تأكد من الرابط وحاول مرة أخرى');
    } finally {
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = '<i class="fas fa-download ml-2"></i> تحميل الآن';
    }
});

downloadFileBtn.addEventListener('click', () => {
    if (downloadUrl) {
        window.location.href = downloadUrl;
    }
});

function showStatus(message) {
    statusText.textContent = message;
    statusMessage.classList.remove('hidden');
}

function showSuccess() {
    successMessage.classList.remove('hidden');
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideAllMessages() {
    statusMessage.classList.add('hidden');
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
}

// Handle Enter key
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        downloadBtn.click();
    }
});
