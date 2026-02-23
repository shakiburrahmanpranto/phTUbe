const isVerified = true;

//if (isVerified === true) {
//  console.log("User is verified");
//} else {
//  console.log("User is not verified");
//}

//console.log(
//  `${isVerified === true ? "User is verified" : "User is not verified"}`
//);

function getTimeString(time) {
  //let hour and rest seconds
  const hour = parseInt(time / 3600);
  let remainingSeconds = time % 3600;
  const mins = parseInt(remainingSeconds / 60);
  remainingSeconds = remainingSeconds % 60;
  return `${hour} hour ${mins} minute ${remainingSeconds} seconds ago`;
}
console.log(getTimeString(7484));
