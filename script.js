function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = {
                id: 1 ,
                name: "Yusuf",
                age: 16
            };
            resolve(user);
        }, 1000);
    });
}
getUser()
    .then((user) => {
        console.log(`Then: ${JSON.stringify(user)}`);
    })
    .catch((error) => {
        console.log(`Error: ${error}`);
    });
async function showUser() {
    try {
        const user = await getUser();
        console.log(`Async/Await: ${JSON.stringify(user)}`);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}
showUser();
const promise1 = new Promise((resolve) => {
    setTimeout(() => resolve("First Promise"), 1000);
});

const promise2 = new Promise((resolve) => {
    setTimeout(() => resolve("Second Promise"), 2000);
});

const promise3 = new Promise((resolve) => {
    setTimeout(() => resolve("Third Promise"), 3000);
});
Promise.all([promise1, promise2, promise3])
    .then((results) => {
        console.log(`Promise.all: ${JSON.stringify(results)}`);
    })
    .catch((error) => {
        console.log(`Error: ${error}`);
    });
const promise4 = Promise.resolve("Successful Promise");
const promise5 = Promise.reject("Rejected Promise");
Promise.allSettled([promise4, promise5])
    .then((results) => {
        console.log(`Promise.allSettled: ${JSON.stringify(results)}`);
    });
