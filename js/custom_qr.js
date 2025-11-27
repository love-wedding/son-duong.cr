
document.addEventListener('DOMContentLoaded', function() {
    const qrTriggers = document.querySelectorAll('.qr-trigger');

    qrTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(event) {
            const qrImageUrl = this.getAttribute('data-qr-src');
            const popupId = this.getAttribute('data-popup-id');
            const popupImageId = this.getAttribute('data-popup-image-id');

            if (qrImageUrl && popupId && popupImageId) {
                const popup = document.getElementById(popupId);
                if (popup) {
                    const popupImageContainer = popup.querySelector('#' + popupImageId + ' .ladi-image-background');
                    if (popupImageContainer) {
                        popupImageContainer.style.backgroundImage = `url('${qrImageUrl}')`;
                    }
                }
            }
        });
    });
});
