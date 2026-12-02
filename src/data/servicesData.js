import {categories} from './portfolioData.js';
export const services=categories.filter(c=>c.id!=='other-photography').map(c=>({id:c.id,title:c.title,image:c.coverImage,
description:`${c.description} Editable sample description.`,price:'Contact for Packages'}));
