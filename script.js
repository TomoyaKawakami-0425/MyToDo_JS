// 必要なHTML要素を取得
const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

// To Doを追加する関数
function addTodoItem() {
    const todoText = todoInput.value.trim(); // 入力値を取得し、前後の空白を削除

    // 入力値が空の場合は処理を終了
    if (todoText === "") {
        alert("To Doを入力してください。");
        return;
    }

    // 1. 新しいリストアイテム（li）を作成
    const listItem = document.createElement('li');

    // 2. To Doのテキスト部分を作成
    const textSpan = document.createElement('span');
    textSpan.textContent = todoText;
    textSpan.classList.add('todo-text');

    // 3. 削除ボタンを作成
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';
    deleteButton.classList.add('delete-button');

    // 4. 要素をリストアイテムに追加
    listItem.appendChild(textSpan);
    listItem.appendChild(deleteButton);

  // 5. リストコンテナに追加
    todoList.appendChild(listItem);

    // 6. 入力フィールドをクリア
    todoInput.value = '';
    
    // --- イベントリスナーの追加 ---
    
    // To Doの完了/未完了を切り替える (テキスト部分をクリック)
    textSpan.addEventListener('click', function() {
        listItem.classList.toggle('completed'); // 'completed'クラスを付け外しする
    });

    // To Doを削除する (削除ボタンをクリック)
    deleteButton.addEventListener('click', function() {
        todoList.removeChild(listItem);
    });
}

// --- イベントリスナーの設定 ---

// 「追加」ボタンがクリックされたときの処理
addButton.addEventListener('click', addTodoItem);

// 入力フィールドでEnterキーが押されたときの処理
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodoItem();
    }
});