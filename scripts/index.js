import { setEventListeners, resetValidation } from "./validate.js";
const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const editButton = document.querySelector(".profile__edit-button");
const editPopup = document.querySelector("#edit-popup");
const closeButton = editPopup.querySelector(".popup__close");

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const nameInput = editPopup.querySelector(".popup__input_type_name");
const descriptionInput = editPopup.querySelector(
  ".popup__input_type_description",
);
const formElement = editPopup.querySelector("#edit-profile-form");
const cardList = document.querySelector(".cards__list");
const cardTemplate = document.querySelector("#card-template");
const addButton = document.querySelector(".profile__add-button");
const newCardPopup = document.querySelector("#new-card-popup");
const newCardCloseButton = newCardPopup.querySelector(".popup__close");
const newCardForm = newCardPopup.querySelector("#new-card-form");
const imagePopup = document.querySelector("#image-popup");
const popupImage = imagePopup.querySelector(".popup__image");
const popupCaption = imagePopup.querySelector(".popup__caption");
const imagePopupCloseButton = imagePopup.querySelector(".popup__close");

function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscClose);
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscClose);
}

function closeModalWithReset(modal) {
  closeModal(modal);

  const formElement = modal.querySelector(".popup__form");

  if (formElement) {
    resetValidation(formElement, "popup__button_disabled");
  }
}

function fillProfileForm() {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();

  resetValidation(formElement, "popup__button_disabled");

  openModal(editPopup);
}

editButton.addEventListener("click", function () {
  handleOpenEditModal();
});

closeButton.addEventListener("click", function () {
  closeModalWithReset(editPopup);
});

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  const nameInput = formElement.querySelector(".popup__input_type_name");
  const jobInput = formElement.querySelector(".popup__input_type_description");

  const name = nameInput.value;
  const job = jobInput.value;

  profileTitle.textContent = name;
  profileDescription.textContent = job;

  closeModalWithReset(editPopup);
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const cardNameInput = newCardForm.querySelector(
    ".popup__input_type_card-name",
  );

  const cardLinkInput = newCardForm.querySelector(".popup__input_type_url");

  const name = cardNameInput.value;
  const link = cardLinkInput.value;

  renderCard(name, link, cardList);

  closeModalWithReset(newCardPopup);

  newCardForm.reset();
}

editPopup.addEventListener("click", handleOverlayClick);
newCardPopup.addEventListener("click", handleOverlayClick);
imagePopup.addEventListener("click", handleOverlayClick);

function getCardElement(
  name = "Sin título",
  link = "./images/placeholder.jpg",
) {
  const cardElement = cardTemplate.content
    .querySelector(".card")
    .cloneNode(true);

  const cardImage = cardElement.querySelector(".card__image");
  const cardTitle = cardElement.querySelector(".card__title");

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  const likeButton = cardElement.querySelector(".card__like-button");

  likeButton.addEventListener("click", handleLikeButtonClick);
  const deleteButton = cardElement.querySelector(".card__delete-button");

  deleteButton.addEventListener("click", handleDeleteButtonClick);
  cardImage.addEventListener("click", handleImageClick);

  return cardElement;
}
imagePopupCloseButton.addEventListener("click", function () {
  closeModalWithReset(imagePopup);
});

function handleImageClick(evt) {
  popupImage.src = evt.target.src;
  popupImage.alt = evt.target.alt;
  popupCaption.textContent = evt.target.alt;

  openModal(imagePopup);
}

function handleDeleteButtonClick(evt) {
  const cardElement = evt.target.closest(".card");
  cardElement.remove();
}

function handleLikeButtonClick(evt) {
  evt.target.classList.toggle("card__like-button_is-active");
}

function renderCard(name, link, container) {
  const cardElement = getCardElement(name, link);
  container.prepend(cardElement);
}
initialCards.forEach(function (card) {
  renderCard(card.name, card.link, cardList);
});
addButton.addEventListener("click", function () {
  resetValidation(newCardForm, "popup__button_disabled");

  openModal(newCardPopup);
});
newCardCloseButton.addEventListener("click", function () {
  closeModalWithReset(newCardPopup);
});

function handleOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closeModalWithReset(evt.currentTarget);
  }
}

function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");

    if (openedPopup) {
      closeModalWithReset(openedPopup);
    }
  }
}

setEventListeners(
  formElement,
  handleProfileFormSubmit,
  "popup__button_disabled",
);

setEventListeners(newCardForm, handleCardFormSubmit, "popup__button_disabled");
