const jewelryItems = [
    { name: 'Gold Necklace', description: 'Elegant gold necklace.', price: '$120' },
    { name: 'Silver Ring', description: 'Beautiful silver ring.', price: '$50' },
    { name: 'Diamond Earrings', description: 'Shimmering diamond earrings.', price: '$200' }
];

function displayItemDetails(item) {
    const detailsDiv = document.getElementById('item-details');
    detailsDiv.innerHTML = `
        <h2>${item.name}</h2>
        <p>${item.description}</p>
        <p>Price: ${item.price}</p>
    `;
    detailsDiv.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    const itemsList = document.getElementById('items-list');

    jewelryItems.forEach(item => {
        const itemButton = document.createElement('button');
        itemButton.textContent = item.name;
        itemButton.onclick = () => displayItemDetails(item);
        itemsList.appendChild(itemButton);
    });
});