// ==================== [ចាវ៉ាគ្រាន់តែជួយបង្គាប់បន្សំ] មុខងារប្តូរ Tab បង្ហាញព័ត៌មានតាមប្រភេទ ====================
function switchTab(category) {
    // ១. ដូរស្ទីលប៊ូតុងម៉ឺនុយដែលបានចុច (Active Button Class)
    const buttons = document.querySelectorAll('.nav-menu-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // ២. ចាប់យកកាតព័ត៌មាន HTML ទាំងអស់ដែលមាននៅលើទំព័រ
    const newsCards = document.querySelectorAll('.news-item');

    // ៣. បង្គាប់ឱ្យលាក់ ឬបង្ហាញ កាតនីមួយៗទៅតាម Class ប្រភេទរបស់វា (CSS Display Control)
    newsCards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block'; // បង្ហាញទាំងអស់
        } else {
            if (card.classList.contains(category)) {
                card.style.display = 'block'; // បង្ហាញតែប្រភេទដែលត្រូវគ្នា
            } else {
                card.style.display = 'none';  // លាក់ប្រភេទផ្សេងទៀត
            }
        }
    });
}

console.log("🔔 ប្រព័ន្ធបង្គាប់បន្សំ HTML/CSS ដំណើរការបានជោគជ័យ ១០០%!");