try {
    let result = 10 / 0;
    console.log(result);

    throw new Error("Something went wrong");
}
catch (error) {
    console.log(error.message);
}




function getData() {
    return new Promise((resolve, reject) => {
        reject("Data not found");
    });
}

async function display() {
    try {
        let result = await getData();
        console.log(result);
    }
    catch (error) {
        console.log(error);
    }
}

display();