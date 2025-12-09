// src/services/skillService.js
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "skills";

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || "[]";
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading skills from storage", e);
    return [];
  }
}

function writeAll(skills) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
}

export function getAllSkills() {
  return readAll();
}

export function addSkill(skill) {
  const all = readAll();
  const newSkill = { ...skill, id: uuidv4() };
  all.push(newSkill);
  writeAll(all);
  return newSkill;
}

export function findSkillById(id) {
  return readAll().find((s) => s.id === id);
}
