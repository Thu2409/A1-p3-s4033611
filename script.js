// --- 1. Global Variables and DOM Elements ---
let model; // To store the loaded TensorFlow.js model
const uploadSection = document.getElementById('upload-section');
const uploadBox = document.getElementById('upload-box');
const imageUpload = document.getElementById('image-upload');
const loadingIndicator = document.getElementById('loading-indicator');
const resultSection = document.getElementById('result-section');
const uploadedImageDisplay = document.getElementById('uploaded-image-display');
const detectionCanvas = document.getElementById('detection-canvas');
const editorialHeadline = document.getElementById('editorial-headline');
const objectName = document.getElementById('object-name');
const suggestedStyle = document.getElementById('suggested-style');
const styleDescription = document.getElementById('style-description');
const paletteSwatches = document.getElementById('palette-swatches');
const saveButton = document.getElementById('save-button');
const resetButton = document.getElementById('reset-button');
let currentImageSrc = ''; // To hold the URL of the uploaded image

// --- 2. Object-to-Style Mapping Table ---
// This is a customizable mapping. Feel free to add more objects and styles!
const objectStyleMap = {
    // Everyday Objects
    'cup': {
        styleTheme: 'Soft Pastel',
        colorPalette: ['#f0f8ff', '#e6e6fa', '#ffe4e1', '#b0e0e6', '#d8bfd8'],
        description: 'Embrace gentle hues and smooth textures for a serene, dreamy ambiance. Think minimalist shapes with a touch of whimsy.',
        headline: 'THE WHISPER OF A GENTLE CUP'
    },
    'mug': {
        styleTheme: 'Warm Earthy',
        colorPalette: ['#a0522d', '#d2b48c', '#deb887', '#cd853f', '#8b4513'],
        description: 'Rich, natural tones and organic forms evoke comfort and a grounding connection to nature. Perfect for rustic charm.',
        headline: 'EARTHY HUES FOR YOUR DAILY RITUAL'
    },
    'chair': {
        styleTheme: 'Minimalist Monochrome',
        colorPalette: ['#000000', '#333333', '#888888', '#cccccc', '#f5f5f5'],
        description: 'Sleek lines, a focus on form, and a timeless black, white, and grey palette. Sophistication through simplicity.',
        headline: 'THE ART OF SILENCE: A MONOCHROME CHAIR'
    },
    'dining table': {
        styleTheme: 'Classic Academia',
        colorPalette: ['#4a2c2a', '#a52a2a', '#b8860b', '#f5deb3', '#696969'],
        description: 'Rich woods, deep leathers, and antique brass details. A nod to intellectual elegance and enduring tradition.',
        headline: 'ELEGANCE ETCHED IN TIMBER'
    },
    'sports ball': { // This will catch tennis balls, soccer balls, etc.
        styleTheme: 'Vibrant Play',
        colorPalette: ['#ff6347', '#1e90ff', '#32cd32', '#ffd700', '#ffffff'],
        description: 'Bright, energetic colors and dynamic forms that convey movement and joyful activity. Unleash playful exuberance.',
        headline: 'A BURST OF PLAYFUL ENERGY'
    },
    'book': {
        styleTheme: 'Classic Academia',
        colorPalette: ['#5a3a2b', '#7c5a3d', '#b0a090', '#f5f5dc', '#36454F'],
        description: 'Deep, muted tones, aged textures, and a contemplative atmosphere. Evokes a sense of history and knowledge.',
        headline: 'THE SOPHISTICATION OF A WELL-READ LIFE'
    },
    'remote': {
        styleTheme: 'Futuristic Chrome',
        colorPalette: ['#e0e0e0', '#a0a0a0', '#404040', '#1a1a1a', '#00ced1'],
        description: 'Metallic sheens, sharp angles, and cool, reflective surfaces. A vision of innovation and sleek modernity.',
        headline: 'INTO THE FUTURE: A SLEEK DEVICE'
    },
    'keyboard': {
        styleTheme: 'Minimalist Monochrome',
        colorPalette: ['#1a1a1a', '#444444', '#aaaaaa', '#ffffff', '#00bcd4'],
        description: 'Clean, uncluttered, and highly functional. Emphasizes simplicity and efficiency with a stark color contrast.',
        headline: 'TYPING IN ELEGANCE: THE MONOCHROME KEY'
    },
    'mouse': {
        styleTheme: 'Futuristic Chrome',
        colorPalette: ['#c0c0c0', '#808080', '#2a2a2a', '#007bff', '#e6e6fa'],
        description: 'Smooth, ergonomic designs with metallic accents or luminous details. Blends technology with sophisticated form.',
        headline: 'GLIDING INTO THE DIGITAL AGE'
    },
    'laptop': {
        styleTheme: 'Modern Professional',
        colorPalette: ['#343a40', '#6c757d', '#adb5bd', '#e9ecef', '#007bff'],
        description: 'Clean lines, muted sophistication, and a focus on utility. Represents efficiency and understated elegance.',
        headline: 'THE CHIC OF DIGITAL INNOVATION'
    },
    'cell phone': {
        styleTheme: 'Sleek Urban',
        colorPalette: ['#222222', '#666666', '#cccccc', '#00e676', '#a0a0a0'],
        description: 'Sharp, modern design with a cool, confident edge. Reflects the dynamism of city life and contemporary tech.',
        headline: 'URBAN VIBES, POCKET-SIZED POWER'
    },
    'backpack': {
        styleTheme: 'Utility Chic',
        colorPalette: ['#5a5a5a', '#8b4513', '#a0a0a0', '#dcdcdc', '#2e8b57'],
        description: 'Practicality meets understated style. Durable materials and functional design with a refined, adventurous spirit.',
        headline: 'ADVENTURE MEETS REFINED FUNCTION'
    },
    'handbag': {
        styleTheme: 'Elegant Classic',
        colorPalette: ['#800000', '#a0522d', '#b5a68d', '#d4af37', '#e0e0e0'],
        description: 'Timeless designs, luxurious materials, and a sophisticated color palette. Enduring grace and refined taste.',
        headline: 'THE EPITOME OF GRACE'
    },
    'shoe': {
        styleTheme: 'Streetwear Edge',
        colorPalette: ['#1a1a1a', '#ff4500', '#fada5e', '#ffffff', '#8a2be2'],
        description: 'Bold statements, unique textures, and a blend of athletic and urban influences. High-impact and trend-setting.',
        headline: 'STRIDE WITH CONFIDENT STYLE'
    },
    'dress': {
        styleTheme: 'Bohemian Rhapsody',
        colorPalette: ['#8b0000', '#daa520', '#b0c4de', '#f5deb3', '#483d8b'],
        description: 'Flowing fabrics, intricate patterns, and a free-spirited, artistic flair. Embraces individuality and comfort.',
        headline: 'A DANCE OF FREEDOM AND FABRIC'
    },
    'refrigerator': {
        styleTheme: 'Industrial Modern',
        colorPalette: ['#444444', '#777777', '#bbbbbb', '#f0f0f0', '#8b0000'],
        description: 'Raw materials, exposed elements, and a focus on utilitarian design. Blends functionality with an edgy, urban feel.',
        headline: 'THE COOL FACTOR: INDUSTRIAL EDGE'
    },
    'oven': {
        styleTheme: 'Industrial Modern',
        colorPalette: ['#333333', '#606060', '#a0a0a0', '#d8d8d8', '#cc5500'],
        description: 'Sturdy, functional, and visually impactful. Features metallic finishes and robust construction for a contemporary kitchen.',
        headline: 'CULINARY POWER, MODERN FORM'
    },
    'sink': {
        styleTheme: 'Clean Scandinavian',
        colorPalette: ['#e0e0e0', '#f5f5f5', '#a0a0a0', '#b0c4de', '#36454F'],
        description: 'Understated elegance, natural materials, and bright, airy spaces. Functional beauty with a calming simplicity.',
        headline: 'THE ELEGANCE OF PURE FUNCTION'
    },
    'couch': {
        styleTheme: 'Luxe Comfort',
        colorPalette: ['#6d597a', '#a44a3f', '#e0b8a0', '#7b2cbf', '#f0f0f0'],
        description: 'Plush textures, deep seating, and a sophisticated color palette. Invites relaxation with an opulent touch.',
        headline: 'SINK INTO SHEER LUXURY'
    },
    'bed': {
        styleTheme: 'Serene Sanctuary',
        colorPalette: ['#b0c4de', '#d3d3d3', '#f0f8ff', '#e6e6fa', '#778899'],
        description: 'Soft fabrics, calming colors, and a peaceful ambiance. Designed for ultimate relaxation and tranquility.',
        headline: 'YOUR PERSONAL OASIS OF CALM'
    },
    'toilet': {
        styleTheme: 'Clean Scandinavian',
        colorPalette: ['#f8f8f8', '#e0e0e0', '#c0c0c0', '#a0b0c0', '#ffffff'],
        description: 'Utilitarian design with a focus on hygiene and simplicity. Fresh, bright, and functionally elegant.',
        headline: 'PURITY IN FORM AND FUNCTION'
    },
    'tv': {
        styleTheme: 'Sleek Urban',
        colorPalette: ['#111111', '#333333', '#888888', '#00c6ff', '#555555'],
        description: 'Ultra-thin profiles, dark, reflective surfaces, and minimalist stands. Modern entertainment with metropolitan flair.',
        headline: 'THE GLOW OF MODERN ENTERTAINMENT'
    },
    'bicycle': {
        styleTheme: 'Sporty Active',
        colorPalette: ['#1e90ff', '#ff4500', '#32cd32', '#6a5acd', '#000000'],
        description: 'Aerodynamic shapes, lightweight materials, and bold graphics. Designed for speed, endurance, and vibrant living.',
        headline: 'PEDAL INTO VIBRANT ADVENTURE'
    },
    'skateboard': {
        styleTheme: 'Streetwear Edge',
        colorPalette: ['#000000', '#ff0000', '#00ff00', '#0000ff', '#8a2be2'],
        description: 'Raw, graphic-heavy aesthetics combined with functional design. Expresses individuality and urban cool.',
        headline: 'ROLLING WITH REBEL STYLE'
    },
    'knife': {
        styleTheme: 'Industrial Modern',
        colorPalette: ['#a0a0a0', '#606060', '#202020', '#c0c0c0', '#8b0000'],
        description: 'Sharp, clean lines and strong, durable materials. Focuses on precision and understated power in design.',
        headline: 'PRECISION IN STAINLESS STEEL'
    },
    'spoon': {
        styleTheme: 'Classic Elegance',
        colorPalette: ['#c0c0c0', '#a0a0a0', '#e0e0e0', '#d4af37', '#8b4513'],
        description: 'Graceful curves and polished finishes. Timeless appeal with a touch of understated luxury.',
        headline: 'ELEGANCE IN EVERY GESTURE'
    },
    'fork': {
        styleTheme: 'Classic Elegance',
        colorPalette: ['#c0c0c0', '#a0a0a0', '#e0e0e0', '#d4af37', '#8b4513'],
        description: 'Refined forms and smooth, reflective surfaces. Blends practicality with a sense of enduring sophistication.',
        headline: 'GRACEFUL LINES, REFINED TASTE'
    },
    // --- Bổ sung các vật thể theo yêu cầu của bạn ---
    'camera': {
        styleTheme: 'Tech Noir',
        colorPalette: ['#1a1a1a', '#444444', '#777777', '#c0c0c0', '#b22222'],
        description: 'Dark, moody tones with metallic accents, evoking a sense of mystery and sophisticated technology. Captures the essence of urban nightscapes.',
        headline: 'FOCUS ON THE MYSTERIOUS'
    },
    'baseball bat': {
        styleTheme: 'Street Sport',
        colorPalette: ['#222222', '#ff4500', '#ffd700', '#c0c0c0', '#4682b4'],
        description: 'Raw energy and bold graphics, blending athletic utility with an edgy urban aesthetic. Dynamic and ready for impact.',
        headline: 'THE SWING OF URBAN POWER'
    },
    'tennis racket': { // Coco-SSD nhận diện vợt tennis là 'tennis racket'
        styleTheme: 'Active Performance',
        colorPalette: ['#00bfff', '#ff69b4', '#3cb371', '#f0e68c', '#1a1a1a'],
        description: 'Sleek, lightweight designs with bold highlights, emphasizing speed, agility, and competitive spirit. For peak performance.',
        headline: 'SWING INTO STYLISH COMPETITION'
    },
    // Thêm các vật thể khác mà Coco-SSD có thể nhận diện và bạn muốn có phong cách riêng
    // Để tìm tên lớp chính xác của Coco-SSD, bạn có thể tải ảnh lên và xem console log (hoặc hiển thị trên giao diện)
};

// Fallback style for undetected or unmapped objects
const fallbackStyle = {
    styleTheme: 'Eclectic Mix',
    colorPalette: ['#808000', '#d3d3d3', '#ff6347', '#4682b4', '#9370db'],
    description: 'A playful blend of diverse elements and unexpected combinations. Embraces individuality and creative freedom.',
    headline: 'EXPLORE THE UNEXPECTED'
};

// --- 3. TensorFlow.js Model Loading ---
async function loadModel() {
    console.log('Loading TensorFlow.js Coco-SSD model...');
    loadingIndicator.style.display = 'flex'; // Show loading spinner
    try {
        model = await cocoSsd.load();
        console.log('Model loaded.');
        loadingIndicator.style.display = 'none'; // Hide loading spinner
    } catch (error) {
        console.error('Failed to load model:', error);
        alert('Failed to load the object detection model. Please check your internet connection and try again.');
        loadingIndicator.style.display = 'none';
    }
}

// --- 4. Image Upload and Drag-and-Drop Handlers ---
function handleImage(file) {
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = async (e) => {
            currentImageSrc = e.target.result;
            uploadedImageDisplay.src = currentImageSrc;
            uploadedImageDisplay.onload = () => {
                detectObject(uploadedImageDisplay);
            };
            
            // Hide upload, show loading
            uploadSection.style.display = 'none';
            loadingIndicator.style.display = 'flex';
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please upload a valid image file.');
    }
}

// Input change listener
imageUpload.addEventListener('change', (event) => {
    if (event.target.files.length > 0) {
        handleImage(event.target.files[0]);
    }
});

// Drag and drop listeners
uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.add('drag-over');
});

uploadBox.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.remove('drag-over');
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.remove('drag-over');
    if (e.dataTransfer.files.length > 0) {
        handleImage(e.dataTransfer.files[0]);
    }
});

// --- 5. Object Detection Function ---
async function detectObject(imgElement) {
    if (!model) {
        console.error('Model not loaded yet!');
        alert('Please wait, the object detection model is still loading.');
        return;
    }

    const imgWidth = imgElement.naturalWidth;
    const imgHeight = imgElement.naturalHeight;

    // Set canvas dimensions to match image
    detectionCanvas.width = imgWidth;
    detectionCanvas.height = imgHeight;
    const ctx = detectionCanvas.getContext('2d');
    ctx.clearRect(0, 0, detectionCanvas.width, detectionCanvas.height); // Clear previous drawings

    console.log('Running object detection...');
    const predictions = await model.detect(imgElement);
    console.log('Predictions:', predictions); // In ra console để bạn thấy các lớp được nhận diện

    loadingIndicator.style.display = 'none'; // Hide loading spinner

    let detectedObjectLabel = 'Unknown Object';
    let bestPrediction = null;

    if (predictions.length > 0) {
        // Find the prediction with the highest score
        bestPrediction = predictions.reduce((prev, current) => (prev.score > current.score ? prev : current));
        detectedObjectLabel = bestPrediction.class;

        // Draw bounding box and label
        const [x, y, width, height] = bestPrediction.bbox;
        ctx.strokeStyle = '#00FFFF'; // Cyan color for the box
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);
        ctx.fillStyle = '#00FFFF';
        ctx.font = '24px Arial';
        ctx.fillText(`${detectedObjectLabel} (${Math.round(bestPrediction.score * 100)}%)`, x, y > 20 ? y - 10 : y + 25);
    }

    // --- 6. Generate Style Suggestion and Display Results ---
    // Sử dụng toLowerCase() để khớp với keys trong objectStyleMap
    const styleData = objectStyleMap[detectedObjectLabel.toLowerCase()] || fallbackStyle;

    editorialHeadline.textContent = styleData.headline;
    objectName.textContent = detectedObjectLabel.toUpperCase();
    suggestedStyle.textContent = styleData.styleTheme;
    styleDescription.textContent = styleData.description;

    // Populate color swatches
    paletteSwatches.innerHTML = ''; // Clear previous swatches
    styleData.colorPalette.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color;
        paletteSwatches.appendChild(swatch);
    });

    // Show result section with animation
    resultSection.style.display = 'grid';
    // Small delay to ensure display:grid is applied before transition
    requestAnimationFrame(() => {
        resultSection.classList.add('visible');
    });
}

// --- 7. Save/Export Function ---
saveButton.addEventListener('click', () => {
    // Temporarily hide buttons for a clean screenshot
    saveButton.style.display = 'none';
    resetButton.style.display = 'none';

    // Use html2canvas to capture the editorial card
    html2canvas(document.querySelector('.editorial-card'), {
        useCORS: true, // Important for loading images from different origins if applicable
        scale: 2, // Increase resolution for better quality
        logging: false // Disable logging for cleaner console
    }).then(canvas => {
        // Re-display buttons
        saveButton.style.display = 'block';
        resetButton.style.display = 'block';

        const link = document.createElement('a');
        link.download = `style_matcher_${objectName.textContent.toLowerCase().replace(/\s/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(error => {
        console.error("Error capturing card:", error);
        alert("Failed to save the editorial card. Please try again.");
        // Ensure buttons are visible even if capture fails
        saveButton.style.display = 'block';
        resetButton.style.display = 'block';
    });
});

// --- 8. Reset Function ---
resetButton.addEventListener('click', () => {
    // Hide result section with animation
    resultSection.classList.remove('visible');
    resultSection.addEventListener('transitionend', () => {
        resultSection.style.display = 'none';
        // Clear previous image and canvas
        uploadedImageDisplay.src = '';
        const ctx = detectionCanvas.getContext('2d');
        ctx.clearRect(0, 0, detectionCanvas.width, detectionCanvas.height);
        
        // Show upload section
        uploadSection.style.display = 'flex';
        uploadBox.classList.remove('drag-over'); // Clean up drag state
    }, { once: true }); // Ensure event listener runs only once
});

// --- 9. Initialize App ---
document.addEventListener('DOMContentLoaded', loadModel); // Load model when DOM is ready