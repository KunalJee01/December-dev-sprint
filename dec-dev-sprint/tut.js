const Student = {
    name : "Kunal",
    age : "20",
    branch : "MnC",
    cpRating : 900
};
const {name, age, branch} = Student;
console.log(`${name}-${age},${branch}`);

const dead = false;
const newname = "Arvind";
console.log(`${newname} is ${dead}`);
// console.log(console.log((dead)));

let {cpRating} = Student;
const rank = (cpRating) => {
    return cpRating > 1000 ? "Pupil" : "Newbie";
}
console.log(rank(cpRating));
// console.log(console.log(rank(cpRating)));

const classs = (x) => {
    return x > 10 ? "Big" : "Smol";
};
console.log(classs(10));

const boostRating = (cpRating) => cpRating+300;
console.log(boostRating(cpRating));
cpRating = boostRating(cpRating);
// console.log(console.log(boostRating(cpRating)));
console.log(rank(cpRating));


const settings = [1,2,3,4,5];
const update = settings.map((r)=>r-1);
console.log(update);

const credits = [0,1,2,3];
const credx10 = credits.map((x)=>x*10);
console.log(credx10);
console.log(typeof(credx10));

const credfil = credx10.filter((x)=>x>=10);
console.log(credfil);


// const getRating = async () => {
//   const res = await fetch("https://codeforces.com/api/user.info?handles=kunal12307k");
//   const data = await res.json();
//   console.log("Tourist Rating:", data.result[0].rating);
// };
// getRating();

// const getRating = async() => {
//     const res = await fetch("https://api.github.com/users/KunalJee01");
//     const data = await res.json();
//     console.log(data);
// }
// getRating();

const getGitHubProfile = async () => {
    const res = await fetch("https://api.github.com/users/KunalJee01");
    const data = await res.json();
    console.log(data.login, "| Public Repos:", data.public_repos);
};

getGitHubProfile();