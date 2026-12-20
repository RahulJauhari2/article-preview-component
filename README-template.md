# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)



## Overview
  
### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![Desktop](./captured/MacBook%20Pro-1797781627787.jpeg)
![Tablet](./captured/iPad-1797781595465.jpeg)
![Mobile](./captured/iPhone%2012%20Pro-1797781565087.jpeg)



### Links

- Solution URL: [GitHub](https://github.com/RahulJauhari2/article-preview-component)
- Live Site URL:(https://rahuljauhari2.github.io/article-preview-component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- java script






### What I learned



``` CSS
.share-link {
  display: none; 
  position: absolute;
  inset: 0 -2rem 0 -2rem;
  background-color: var(--Very-Dark-Grayish-Blue);
  color: var(--Grayish-Blue);
  align-items: center;
  gap: 1rem;
  padding: 0 2rem;
}
```
```js
shareBtn.addEventListener('click', () => {
  shareMenu.classList.toggle('active');
});
```


## Author

- Website - [Rahul jauhari](https://rahuljauhari2.github.io/social-links-profile/)
- Frontend Mentor - [@RahulJauhari2](https://www.frontendmentor.io/profile/RahulJauhari2)
- Twitter - [@Rahul_jauhari87](https://x.com/Rahul_jauhari87)

**Note: Delete this note and add/remove/edit lines above based on what links you'd like to share.**
