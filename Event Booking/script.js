const form = document.getElementById("bookingForm");
const fullNameInput = document.getElementById("fullName");
const phoneInput = document.getElementById("phone");
const ticketTypeInput = document.getElementById("ticketType");
const ticketCountInput = document.getElementById("ticketCount");

const fullNameError = document.getElementById("fullNameError");
const phoneError = document.getElementById("phoneError");
const ticketCountError = document.getElementById("ticketCountError");

const successModal = document.getElementById("successModal");
const modalContent = document.getElementById("modalContent");
const modalMessage = document.getElementById("modalMessage");
const closeModalBtn = document.getElementById("closeModalBtn");

function showError(element, message) {
  element.textContent = message;
  element.classList.remove("hidden");
  element.classList.add("animate-fadeIn");
}

function hideError(element) {
  element.classList.add("hidden");
  element.classList.remove("animate-fadeIn");
}

function validateFullName(fullName) {
  const nameParts = fullName.trim().split(/\s+/);
  return nameParts.length >= 2;
}

function validateTicketCount(ticketCount, ticketType) {
  const count = parseInt(ticketCount, 10);
  if (ticketType === "vip" || ticketType === "premium") {
    return count >= 1 && count <= 2;
  }
  return count >= 1 && count <= 5;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = fullNameInput.value;
  const phone = phoneInput.value;
  const ticketType = ticketTypeInput.value;
  const ticketCount = ticketCountInput.value;

  let isValid = true;

  if (!validateFullName(fullName)) {
    showError(fullNameError, "ชื่อ-นามสกุลต้องมีอย่างน้อย 2 คำ");
    isValid = false;
  } else {
    hideError(fullNameError);
  }

  if (!phoneInput.checkValidity()) {
    showError(
      phoneError,
      "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลักและขึ้นต้นด้วย 0"
    );
    isValid = false;
  } else {
    hideError(phoneError);
  }

  if (!validateTicketCount(ticketCount, ticketType)) {
    if (ticketType === "vip" || ticketType === "premium") {
      showError(
        ticketCountError,
        "ตั๋วประเภท VIP และ Premium จำนวนตั๋วต้องไม่เกิน 2 ใบ"
      );
    } else {
      showError(ticketCountError, "จำนวนตั๋วต้องอยู่ระหว่าง 1 ถึง 5");
    }
    isValid = false;
  } else {
    hideError(ticketCountError);
  }

  if (isValid) {
    const message = `คุณได้จองตั๋ว ${ticketType.toUpperCase()} จำนวน ${ticketCount} ใบแล้ว`;
    modalMessage.innerHTML = message;

    successModal.classList.remove("hidden");
    successModal.classList.add("flex", "opacity-100");
    setTimeout(() => {
      modalContent.classList.remove("scale-95", "opacity-0");
      modalContent.classList.add("scale-100", "opacity-100");
    }, 100);
  }
});

closeModalBtn.addEventListener("click", function () {
  modalContent.classList.remove("scale-100", "opacity-100");
  modalContent.classList.add("scale-95", "opacity-0");
  setTimeout(() => {
    successModal.classList.add("hidden");
    successModal.classList.remove("flex", "opacity-100");
    form.reset();
  }, 300);
});
