let modiImg = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Prime_Minister_Modi_at_Tirupati_Balaji_Temple.jpg/500px-Prime_Minister_Modi_at_Tirupati_Balaji_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/The_Chief_Minister_of_Gujarat_Shri_Narendra_Modi_calls_on_the_Prime_Minister_Dr._Manmohan_Singh_in_New_Delhi_on_June_30%2C_2004.jpg/500px-The_Chief_Minister_of_Gujarat_Shri_Narendra_Modi_calls_on_the_Prime_Minister_Dr._Manmohan_Singh_in_New_Delhi_on_June_30%2C_2004.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/The_President%2C_Shri_Ram_Nath_Kovind_administering_the_oath_of_office_of_the_Prime_Minister_to_Shri_Narendra_Modi%2C_at_a_Swearing-in_Ceremony%2C_at_Rashtrapati_Bhavan%2C_in_New_Delhi_on_May_30%2C_2019_%283%29.jpg/500px-thumbnail.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_%26_President_Of_The_Russian_Federation_Mr._Vladimir_Putin_At_The_Grand_Kremlin_Palace.jpg/500px-Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_%26_President_Of_The_Russian_Federation_Mr._Vladimir_Putin_At_The_Grand_Kremlin_Palace.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Narendra_Modi_figure_at_Madame_Tussauds_London_%2833783646132%29.jpg/500px-Narendra_Modi_figure_at_Madame_Tussauds_London_%2833783646132%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Shri_Narendra_Modi%2C_Prime_Minister_of_India_%283x4_cropped%29.jpg/500px-Shri_Narendra_Modi%2C_Prime_Minister_of_India_%283x4_cropped%29.jpg"
]

function replaceImages() {
  const imgs = document.querySelectorAll("img");
  imgs.forEach(img => {
    const randomImg = Math.floor(Math.random() * modiImg.length);
    img.src = modiImg[randomImg];
  });
}

function replaceHeader() {
  const header = document.querySelectorAll("h1");
  for (let i = 0; i < header.length; i++) {
    header[i].textContent = "Modi is Modi";
  }
}

replaceImages();
replaceHeader();

const observer = new MutationObserver(replaceImages);
observer.observe(document.body, { childList: true, subtree: true });
