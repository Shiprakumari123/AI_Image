// index.js

let generateImageForm = 
    document.getElementById('generate-image-form');
let formInput = 
    document.getElementById('input-value');
let imageContainerText = 
    document.getElementById('imageContainerText');
let imageGenerated = 
    document.getElementById('generated-image');
let imageContainer = 
    document.getElementById('images-visible');

async function fetchImages(category) {
    imageContainerText.innerText = "Loading image...";
    imageContainer.style.display = "block";
    
    // Direct image from Unsplash - search word ke related
    let imageUrl = `https://source.unsplash.com/800x600/?${encodeURIComponent(category)},nature`;
    
    imageContainerText.innerText = 
    "Below is your generated Image:";
    imageContainer.style.display = "block";
    imageGenerated.src = imageUrl;
    imageGenerated.style.display = "block";
    
    // Error handling agar image load na ho
    imageGenerated.onerror = function() {
        // Fallback to different source
        imageGenerated.src = `https://loremflickr.com/800/600/${encodeURIComponent(category)}`;
        imageGenerated.onerror = function() {
            // Last fallback
            imageGenerated.src = `https://via.placeholder.com/800x600?text=${encodeURIComponent(category)}`;
        }
    }
}

generateImageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let enteredText = formInput.value;
    if (enteredText !== "") {
        fetchImages(enteredText);
    }
    else {
        imageContainerText.innerText = 
            "Input field can not be empty!";
    }
})