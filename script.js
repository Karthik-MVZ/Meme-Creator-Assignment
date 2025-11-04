const memeContainer = document.getElementById("memeContainer");
const addBtn = document.getElementById("addBtn");
const imageInput = document.getElementById("imageInput");
const captionInput = document.getElementById("captionInput");

function createMeme(src, captionText) 
{
  const memeDiv = document.createElement("div");
  memeDiv.className = "meme";

  const img = document.createElement("img");
  img.src = src;

  const caption = document.createElement("div");
  caption.className = "caption";
  caption.textContent = captionText;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newCaption = prompt("Edit caption:", caption.textContent);
    if(newCaption !== null) 
        caption.textContent = newCaption;
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => memeDiv.remove();

  memeDiv.appendChild(img);
  memeDiv.appendChild(caption);
  memeDiv.appendChild(editBtn);
  memeDiv.appendChild(deleteBtn);

  memeContainer.appendChild(memeDiv);
}

addBtn.addEventListener("click", () => {
  const file = imageInput.files[0];
  const captionText = captionInput.value.trim();

  if(!file || !captionText) 
{
    alert("Please add an image and caption!");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    createMeme(reader.result, captionText);
  };
  reader.readAsDataURL(file);

  imageInput.value = "";
  captionInput.value = "";
});
