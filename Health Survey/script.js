const healthSurveyForm = document.getElementById("healthSurveyForm");
const ageInput = document.getElementById("age");
const genderInputs = document.querySelectorAll('input[name="gender"]');
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const hasConditionCheckbox = document.getElementById("hasCondition");
const conditionDetailsTextarea = document.getElementById("conditionDetails");

const ageError = document.getElementById("ageError");
const genderError = document.getElementById("genderError");
const weightError = document.getElementById("weightError");
const heightError = document.getElementById("heightError");
const conditionDetailsError = document.getElementById("conditionDetailsError");

const bmiModal = document.getElementById("bmiModal");
const modalContent = document.getElementById("modalContent");
const bmiResultElement = document.getElementById("bmiResult");
const bmiCategoryElement = document.getElementById("bmiCategory");
const closeBmiModalBtn = document.getElementById("closeBmiModalBtn");

function showError(element, message) {
  element.textContent = message;
  element.classList.remove("hidden");
}

function hideError(element) {
  element.classList.add("hidden");
}

function calculateBMI(weight, height) {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return bmi.toFixed(2);
}

function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return "น้ำหนักน้อย";
  } else if (bmi < 23) {
    return "ปกติ";
  } else if (bmi < 25) {
    return "น้ำหนักเกิน";
  } else {
    return "อ้วน";
  }
}

healthSurveyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let isValid = true;

  const age = parseInt(ageInput.value);
  if (isNaN(age) || age < 15 || age > 60) {
    showError(ageError, "อายุต้องอยู่ระหว่าง 15-60 ปี");
    isValid = false;
  } else {
    hideError(ageError);
  }

  let genderSelected = false;
  genderInputs.forEach((input) => {
    if (input.checked) {
      genderSelected = true;
    }
  });
  if (!genderSelected) {
    showError(genderError, "กรุณาเลือกเพศ");
    isValid = false;
  } else {
    hideError(genderError);
  }
  const weight = parseFloat(weightInput.value);
  if (isNaN(weight) || weight <= 0) {
    showError(weightError, "น้ำหนักต้องเป็นค่าบวก");
    isValid = false;
  } else {
    hideError(weightError);
  }

  const height = parseFloat(heightInput.value);
  if (isNaN(height) || height <= 0) {
    showError(heightError, "ส่วนสูงต้องเป็นค่าบวก");
    isValid = false;
  } else {
    hideError(heightError);
  }

  if (
    hasConditionCheckbox.checked &&
    conditionDetailsTextarea.value.trim() === ""
  ) {
    showError(conditionDetailsError, "กรุณาระบุโรคประจำตัว");
    isValid = false;
  } else {
    hideError(conditionDetailsError);
  }

  if (isValid) {
    const weightValue = parseFloat(weightInput.value);
    const heightValue = parseFloat(heightInput.value);
    const bmi = calculateBMI(weightValue, heightValue);
    const category = getBMICategory(bmi);

    bmiResultElement.textContent = `ค่า BMI ของคุณคือ: ${bmi}`;
    bmiCategoryElement.textContent = `อยู่ในเกณฑ์: ${category}`;

    bmiModal.classList.remove("hidden");
    bmiModal.classList.add("flex", "opacity-100");
    setTimeout(() => {
      modalContent.classList.remove("scale-95", "opacity-0");
      modalContent.classList.add("scale-100", "opacity-100");
    }, 100);
  }
});

hasConditionCheckbox.addEventListener("change", function () {
  conditionDetailsTextarea.classList.toggle("hidden", !this.checked);
});

closeBmiModalBtn.addEventListener("click", function () {
  modalContent.classList.remove("scale-100", "opacity-100");
  modalContent.classList.add("scale-95", "opacity-0");
  setTimeout(() => {
    bmiModal.classList.add("hidden");
    bmiModal.classList.remove("flex", "opacity-100");
    healthSurveyForm.reset();
  }, 300);
});
