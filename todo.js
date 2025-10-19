let todoList = [];
let command = prompt('コマンドを入力してください(new,list,delete,quit)');

while (command !== 'quit' && command !== 'q') {
  if (command === 'new') {
    let newTask = prompt('新しいタスクを入力してください');
    todoList.push(newTask);
    console.log(`${newTask}"を追加しました"`);
  } else if (command === 'list') {
    console.log('-----タスク一覧-----');
    for (let i = 0; i < todoList.length; i++) {
      console.log(`${i}:${todoList[i]}`);
    }
  } else if (command === 'delete') {
    let deleteTask = parseInt(prompt('削除するタスクを入力してください'));
    if (!Number.isNaN(deleteTask)) {
      deleteTask = Number(deleteTask);
      todoList.splice(deleteTask, 1);
      console.log(`${deleteTask}を削除しました`);
    } else {
      console.log('無効な入力です');
    }
  }
  command = prompt('コマンドを入力してください(new,list,delete,quit)');
}
