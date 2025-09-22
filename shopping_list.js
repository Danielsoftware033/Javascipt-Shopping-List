const addBtn = document.getElementById('add-btn')
const itemInput = document.getElementById('item-input')
const shoppingList = document.getElementById('shopping-list')
const clearAllBtn = document.getElementById('clear-all')
const clearCompletedBtn = document.getElementById('clear-completed')


addBtn.addEventListener('click', () => {
    const itemName = itemInput.value
    if (!itemName) return

    const li = document.createElement('li')
    li.textContent = itemName

    const completeBtn = document.createElement('button')
    completeBtn.textContent = 'Complete'
    completeBtn.className = 'button'

    li.appendChild(completeBtn)
    shoppingList.appendChild(li)

    itemInput.value = ''
    updateStats()
})

clearAllBtn.addEventListener('click', () => {
    shoppingList.innerHTML = ''
    updateStats()
})

shoppingList.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
        const li = event.target.parentElement
        li.classList.toggle('completed') 
        updateStats()
    }
})

clearCompletedBtn.addEventListener('click', () => {
    document.querySelectorAll('.completed').forEach(item => item.remove())
    updateStats()
})

function updateStats() {
    const allItems = shoppingList.querySelectorAll('li')
    const completedItems = shoppingList.querySelectorAll('.completed')
    document.getElementById('total-count').textContent = allItems.length
    document.getElementById('completed-count').textContent = completedItems.length
    document.getElementById('remaining-count').textContent = allItems.length - completedItems.length
}
