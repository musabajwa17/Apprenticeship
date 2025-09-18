document.getElementById("upload-jobs-button").addEventListener("click", function () {
    fetch("jobButton.html")
      .then(response => response.text())
      .then(data => {
        document.getElementById("upload-modal-container").innerHTML = data;
  
        const modal = document.getElementById("upload-modal");
        if (modal) {
          modal.classList.remove("hidden");
        }
  
        // Define close function globally
        window.closeUploadModal = function () {
          modal.classList.add("hidden");
        };
      });
  });
  