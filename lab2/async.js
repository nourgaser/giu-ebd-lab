function printDelayedMessage(msg, time = 1000) {
    setTimeout(() => {
        console.log(msg);
    }, time)
}

printDelayedMessage("I'm 1 second late! :)");

fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    const firstUser = data[0];
    console.log(`First user's name is ${firstUser.name}`)
})
  .catch(e => {
    console.error(e);
  });