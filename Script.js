console.log("Script timer started.");

setTimeout(() => {
    document.getElementsByClassName('splash-screen')[0].style.display = 'none';
    document.getElementsByClassName('nav')[0].style.display = 'block';
    console.log("Splash screen hidden, navigation shown.");
}, 5000);

const carDetailsForm = document.querySelector('#carDetails-Form');
const carYardDetailsForm = document.querySelector('#carDetails-form');

const baseUrl = "http://localhost:3000";

const carDetails= {
    Brand: 'Brand',
    YearOfMake: 'YearOfMake',
    Model: 'Model',
    Condition: 'Condition',
    Gear: 'Gear',
    TopSpeed: 'TopSpeed'
};

function postcarDetails() {
    carDetails-FormData.addEventListener('submit', (event) =>{
        event.preventDefault();
        const formTarget = event.target;

        const Brand = formTarget.Brand.value;
        const YearofMake = formTarget.YearOfMake.value;
        const Model = formTarget.Model.value;
        const Condition = formTarget.Condition.value;
        const Gear = formTarget.Gear.value;
        const TopSpeed = formTarget.TopSpeed.value;

        const carDetails= {
           Brand: Brand,
           YearOfMake: YearOfMake,
           Model: Model,
           Condition: Condition,
           Gear: Gear,
           TopSpeed: TopSpeed
        };

        postdata(`${baseUrl}/carDetails`, carDetails);

        carDetailsForm.reset();
    });
}

function post(url, data){
    fetch(url,{
        method:'POST',
        headers:{
            "Content-Type": 'application/json',
        },
        body: JSON.stringify(data)
    }).then((Response) => {
        if(Response.ok){
            throw new Error("There was an issue encountered");
        } else{
            return response.json();
        }
    })
    .then((data) =>{
        console.log("Vehicle saved",data);
        displaycarDetailssaved(data);
    })

    .catch((error)=> console.error('An error was encountered', error));
}

console.log(fetch(`${baseUrl}`/carDetails));

function fetchcarDetails() {
    fetch(`${baseUrl}/carDetails`)
    .then(response =>{
        if(!response.ok){
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data =>{
        console.log("Here are your cars:",data);
        displaycarDetails(data);
    })
    .catch(error =>console.error("Error fetching data:",error));
}


console.log(fetch)
