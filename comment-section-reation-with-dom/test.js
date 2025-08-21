// // first test
// // function onWhiteCall() {
// //   document.body.style.backgroundColor = "white";
// // }
// // function onDarkCall() {
// //   document.body.style.backgroundColor = "black";
// // }

// // const orangeBtn = document.getElementById("orangeMode");
// // console.log(orangeBtn);

// // orangeBtn.onclick = function orangeBtnCall() {
// //   document.body.style.backgroundColor = "orange";
// // };

// // second test
// document.getElementById("upBtn").addEventListener("click", function () {
//   // console.log("it is worked");
//   const nameUpBtn = document.getElementById("inputName");
//   // console.log(nameUpBtn);
//   const nameBtn = nameUpBtn.value;
//   // console.log("nameBtn", nameBtn);
//   const putName = document.getElementById("setName");
//   putName.innerText = nameBtn;
// });

// write comment box and comment here
// step-1 create comment sections button
document.getElementById("postBtn").addEventListener("click", function () {
  console.log("It's Work");
  // step-2 select comment box(textarea elements)
  const writeTextBox = document.getElementById("commentTextBox");
  console.log(writeTextBox);
  const newComment = writeTextBox.value;
  console.log(newComment);
  // optional: when write text in comment box and doing post then comment box empty
  writeTextBox.value = "";

  // step-3 select the comment box parent for setting new comments
  const commentContainerList = document.getElementById("commentContainer");
  console.log(commentContainerList);

  // step-4 create new comment element
  const createNewElement = document.createElement("p");
  createNewElement.innerText = newComment;

  // step-5 connect create new element to parent container using appendChild
  commentContainerList.appendChild(createNewElement);
});
