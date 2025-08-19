
const displayUserInfo = ({
    name = "unknown",
    age = "unknown",
    location: { city = "unknown", country = "unknown" } = {},
    contact: { email = "unknown", phone = "unknown" } = {},
    job: { title = "unknown", company = "unknown" } = {}
} = {}) => {
    console.log(`${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be cantacted via ${email} or ${phone}.`);
}

const person={
  name: "John",
  age: 25,
  location: {
    city: "Hanoi",
    country: "Vietnam"
  },
  contact: {
    email: "john@example.com",
    phone: "0123456789"
  },
  job: {
    title: "Developer",
    company: "Tech Corp"
  }
}

displayUserInfo(person);
displayUserInfo();