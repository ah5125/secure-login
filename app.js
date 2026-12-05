const MAX_ATTEMPTS = 3;
const users = [
    {
        username: "ahmed",
        password: "12345",
        failedAttempts: 0,
        isLocked: false
    },
    {
        username: "mohamed",
        password: "09090",
        failedAttempts: 0,
        isLocked: false
    },
    {
        username: "sara",
        password: "55555",
        failedAttempts: 0,
        isLocked: false
    }
];

const unknownAttempts = {};

function login(username, password) {
    const user = users.find(u => u.username === username);

    if (user === undefined) {

        
        if (unknownAttempts[username] === undefined) {
            unknownAttempts[username] = 0;
            
        }
        unknownAttempts[username]++;
        if (unknownAttempts[username] >= MAX_ATTEMPTS) {
            return "account is locked";
        } 
       
        return "Invalid credentials";
      
    }
    if (user.isLocked === true) {
        return "account is locked";
    }
    if (user.password !== password) {
        user.failedAttempts ++;
        if (user.failedAttempts >= MAX_ATTEMPTS) {
            user.isLocked = true;
            return "account is locked";
        }
        return "Invalid credentials";
    }
    
    user.failedAttempts = 0;
    return "welcome";
   
}

// function getLockedUsers() {
//     // 1) array فاضية
//     const usersLocked = [];
//     // 2) loop على users
//     for (let i = 0; i < users.length; i++) {
//         if (users[i].isLocked === true) {
//             usersLocked.push(users[i].username);
//         }
        
//     };
    
//      return usersLocked;
// }

function getLockedUsers2() {
    const result = users.filter(user => user.isLocked);
    const names = result.map(u => u.username);

    return names;
}

function getUsersAtRisk() {
    const atRisk = users.filter(user => user.failedAttempts === MAX_ATTEMPTS - 1 && user.isLocked === false);
    const result = atRisk.map(u => `${u.username} : ${u.failedAttempts}` );
    return result;
}

// function getTotalFailedAttempts() {
//     let totalFailed = 0;
//     for (let i = 0; i < users.length; i++) {
        
//         totalFailed = users[i].failedAttempts + totalFailed;
        
//     }
//     return totalFailed;
// }

function getTotalFailedAttempts() {
   const totalFailed =  users.reduce((total, user) => total + user.failedAttempts , 0);
   return totalFailed;
}

function getLockedCount (){
    const lockedUsers = users.filter(user => user.isLocked);

    return lockedUsers.length;
}

function safeParse(text) {
    try {
      return {
          ok: true, data: JSON.parse(text)
      }  
    } catch (error) {
        console.log("Invalid Json:", error.message);
        return {ok: false}
    }
}

const result = safeParse('hello');

if (!result.ok) {
    console.log("Invalid request");
}
