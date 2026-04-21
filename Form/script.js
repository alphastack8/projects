document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const imageFile = document.getElementById('image').files[0];

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function(event) {
            // Display user card
            document.getElementById('userImage').src = event.target.result;
            document.getElementById('cardName').textContent = `${firstName} ${lastName}`;
            document.getElementById('cardAge').textContent = age;
            document.getElementById('cardEmail').textContent = email;
            
            // Show card container
            document.getElementById('cardContainer').classList.remove('hidden');
        }
        reader.readAsDataURL(imageFile);
    }
});