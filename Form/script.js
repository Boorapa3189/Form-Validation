const form = document.getElementById("transferForm");
const programTypeInputs = document.querySelectorAll(
  'input[name="programType"]'
);

const newFacultyInput = document.getElementById("newFaculty");
const transferMajorInput = document.getElementById("transferMajor");
const reasonTextarea = document.getElementById("reason");
const fullNameInput = document.getElementById("fullName");
const studentIdInput = document.getElementById("studentId");
const phoneInput = document.getElementById("phone");
const currentMajorInput = document.getElementById("currentMajor");
const currentFacultyInput = document.getElementById("currentFaculty");
const transferSemesterInput = document.getElementById("transferSemester");
const creditsInput = document.getElementById("credits");
const gpaInput = document.getElementById("gpa");

const newFacultyError = document.getElementById("newFacultyError");
const transferMajorError = document.getElementById("transferMajorError");
const reasonError = document.getElementById("reasonError");
const fullNameError = document.getElementById("fullNameError");
const studentIdError = document.getElementById("studentIdError");
const phoneError = document.getElementById("phoneError");
const currentMajorError = document.getElementById("currentMajorError");
const currentFacultyError = document.getElementById("currentFacultyError");
const programTypeError = document.getElementById("programTypeError");
const transferSemesterError = document.getElementById("transferSemesterError");
const creditsError = document.getElementById("creditsError");
const gpaError = document.getElementById("gpaError");

const successModal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModalBtn");

function showError(element, message) {
  if (element) {
    element.textContent = message;
    element.classList.remove("hidden");
  }
}

function hideError(element) {
  if (element) {
    element.classList.add("hidden");
  }
}

programTypeInputs.forEach((input) => {
  input.addEventListener("change", function () {
    if (this.value === "normal") {
      transferSemesterInput.min = "4";
      creditsInput.min = "30";
    } else if (this.value === "equivalent") {
      transferSemesterInput.min = "2";
      creditsInput.min = "18";
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let isValid = true;

  if (fullNameInput.value.trim() === "") {
    showError(fullNameError, "กรุณากรอกชื่อ-นามสกุล");
    isValid = false;
  } else {
    hideError(fullNameError);
  }

  const studentIdPattern = /^[0-9]{10}$/;
  if (!studentIdPattern.test(studentIdInput.value.trim())) {
    showError(studentIdError, "กรุณากรอกรหัสนักศึกษา 10 หลัก");
    isValid = false;
  } else {
    hideError(studentIdError);
  }

  const phonePattern = /^0[0-9]{9}$/;
  if (!phonePattern.test(phoneInput.value.trim())) {
    showError(phoneError, "กรุณากรอกเบอร์โทรศัพท์ 10 หลัก (ขึ้นต้นด้วย 0)");
    isValid = false;
  } else {
    hideError(phoneError);
  }

  if (currentMajorInput.value.trim() === "") {
    showError(currentMajorError, "กรุณาระบุสาขาวิชาปัจจุบัน");
    isValid = false;
  } else {
    hideError(currentMajorError);
  }

  if (currentFacultyInput.value.trim() === "") {
    showError(currentFacultyError, "กรุณาระบุคณะปัจจุบัน");
    isValid = false;
  } else {
    hideError(currentFacultyError);
  }

  let programTypeSelected = Array.from(programTypeInputs).some(
    (input) => input.checked
  );
  if (!programTypeSelected) {
    showError(programTypeError, "กรุณาเลือกประเภทหลักสูตร");
    isValid = false;
  } else {
    hideError(programTypeError);
  }

  if (newFacultyInput.value.trim() === "") {
    showError(newFacultyError, "กรุณาระบุคณะใหม่");
    isValid = false;
  } else {
    hideError(newFacultyError);
  }

  if (transferMajorInput.value.trim() === "") {
    showError(transferMajorError, "กรุณาระบุสาขาวิชาที่ต้องการโอนย้าย");
    isValid = false;
  } else {
    hideError(transferMajorError);
  }

  if (reasonTextarea.value.trim() === "") {
    showError(reasonError, "กรุณาระบุเหตุผลในการโอนย้าย");
    isValid = false;
  } else {
    hideError(reasonError);
  }

  if (
    transferSemesterInput.value === "" ||
    parseInt(transferSemesterInput.value) < parseInt(transferSemesterInput.min)
  ) {
    showError(
      transferSemesterError,
      `ต้องมีระยะเวลาศึกษาในสาขาใหม่ไม่น้อยกว่า ${transferSemesterInput.min} ภาคการศึกษาปกติ`
    );
    isValid = false;
  } else {
    hideError(transferSemesterError);
  }

  if (
    creditsInput.value === "" ||
    parseFloat(creditsInput.value) < parseFloat(creditsInput.min)
  ) {
    showError(
      creditsError,
      `ต้องมีหน่วยกิตสะสมในสาขาเดิมไม่น้อยกว่า ${creditsInput.min} หน่วยกิต`
    );
    isValid = false;
  } else {
    hideError(creditsError);
  }

  if (gpaInput.value === "" || parseFloat(gpaInput.value) < 2.0) {
    showError(gpaError, "เกรดเฉลี่ยสะสมต้องไม่น้อยกว่า 2.00");
    isValid = false;
  } else {
    hideError(gpaError);
  }

  if (isValid) {
    successModal.classList.remove("hidden");
    successModal.classList.add("flex");
  }
});

closeModalBtn.addEventListener("click", function () {
  successModal.classList.add("hidden");
  successModal.classList.remove("flex");
  form.reset();
});
