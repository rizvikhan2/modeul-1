// example1
const familyProfile = {
    name:'Alam Khan Rony', 
    age:50, 
    considar:'Father', 
    Occupation: 'Job Holder'
}
// Object.freeze(familyProfile)
familyProfile.age = familyProfile.age + 2
familyProfile.living_Place = 'Savar'
delete familyProfile.Occupation
console.log(familyProfile)

// example2
const profile = {
    name:'Rizvi Khan',
    age:22,
    selary:4000,
    experiances: 1,

}
Object.freeze(profile)
profile.selary = profile.selary + 2000
profile.Stay = 'Dhaka'
delete profile.age
console.log(profile)
