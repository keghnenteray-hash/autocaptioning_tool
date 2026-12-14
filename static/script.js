
const fileInput = document.getElementById("fileInput");

const uploadArea = document.getElementById("uploadArea");

const filePreview = document.getElementById("filePreview");

const fileName = document.getElementById("fileName");

const fileSize = document.getElementById("fileSize");

const changeFile = document.getElementById("changeFile");

const generateButton = document.getElementById("generateButton");

const uploadState = document.getElementById("uploadState");

const processingState = document.getElementById("processingState");

const completeState = document.getElementById("completeState");

const completedFileName = document.getElementById("completedFileName");

const downloadButton = document.getElementById("downloadButton");

let selectedFile = null;


// FILE SELECTED 

fileInput.addEventListener("change", function () {

    if (this.files.length === 0) {
        return;
    }

    selectedFile = this.files[0];

    showSelectedFile(selectedFile);

});


// SHOW SELECTED FILE

function showSelectedFile(file) {

    fileName.textContent = file.name;

    fileSize.textContent =
        formatFileSize(file.size);

    filePreview.style.display = "flex";

    generateButton.disabled = false;

}


// =========================
// FILE SIZE
// =========================

function formatFileSize(bytes) {

    if (bytes < 1024 * 1024) {

        return (
            (bytes / 1024).toFixed(1)
            + " KB"
        );

    }

    return (
        (bytes / (1024 * 1024)).toFixed(1)
        + " MB"
    );
}


// =========================
// CHANGE FILE
// =========================

changeFile.addEventListener("click", function () {

    fileInput.click();

});


// =========================
// DRAG & DROP
// =========================

uploadArea.addEventListener(
    "dragover",
    function (event) {

        event.preventDefault();

        uploadArea.classList.add("dragging");

    }
);


uploadArea.addEventListener(
    "dragleave",
    function () {

        uploadArea.classList.remove("dragging");

    }
);


uploadArea.addEventListener(
    "drop",
    function (event) {

        event.preventDefault();

        uploadArea.classList.remove("dragging");

        const files = event.dataTransfer.files;

        if (files.length === 0) {
            return;
        }

        selectedFile = files[0];

        fileInput.files = files;

        showSelectedFile(selectedFile);

    }
);


// =========================
// GENERATE
// =========================

generateButton.addEventListener("click", async function () {

    if (!selectedFile) {
        return;
    }

    showProcessingState();

    const formData = new FormData();

    formData.append("media_file", selectedFile);

    const csrfToken = document.querySelector(
        "[name=csrfmiddlewaretoken]"
    ).value;

    try {

        const response = await fetch("/transcribe/", {
            method: "POST",

            headers: {
                "X-CSRFToken": csrfToken
            },

            body: formData
        });

        if (!response.ok) {
            throw new Error("Transcription failed");
        }

        const srtContent = await response.text();

        const blob = new Blob(
            [srtContent],
            { type: "application/x-subrip" }
        );

        const downloadUrl = URL.createObjectURL(blob);

        downloadButton.href = downloadUrl;

        downloadButton.download =
            selectedFile.name.replace(/\.[^/.]+$/, "") + ".srt";

        showCompleteState();

    } catch (error) {

        console.error(error);

        alert("Something went wrong while creating your captions.");

        showUploadState();
    }

});


// =========================
// PROCESSING STATE
// =========================

function showProcessingState() {

    uploadState.style.display = "none";

    processingState.style.display = "flex";

    completeState.style.display = "none";

}


// =========================
// COMPLETE STATE
// =========================

function showCompleteState() {

    uploadState.style.display = "none";

    processingState.style.display = "none";

    completeState.style.display = "flex";

    completedFileName.textContent =
        selectedFile.name.replace(
            /\.[^/.]+$/,
            ""
        ) + ".srt";

}

function showUploadState() {

    uploadState.style.display = "flex";

    processingState.style.display = "none";

    completeState.style.display = "none";

}