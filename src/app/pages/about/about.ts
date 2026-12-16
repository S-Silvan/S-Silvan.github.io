import { Component, computed, signal } from '@angular/core';
import {
  CERTIFICATIONS,
  CertificationCategory,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SkillCategory,
  SKILLS
} from '../../data/portfolio.data';

type SkillFilter = 'All' | SkillCategory;
type CertFilter = 'All' | CertificationCategory;

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  readonly profile = PROFILE;
  readonly experiences = EXPERIENCES;
  readonly education = EDUCATION;
  readonly projects = PROJECTS;

  readonly categories: SkillFilter[] = [
    'All',
    'AI Engineering',
    'Backend & Java',
    'Frontend & Angular',
    'Cloud & DevOps'
  ];

  readonly certCategories: CertFilter[] = [
    'All',
    'AI & Agents',
    'Backend & Cloud',
    'Foundations & Leadership'
  ];

  readonly selectedCategory = signal<SkillFilter>('All');
  readonly selectedCertCategory = signal<CertFilter>('All');

  readonly filteredSkills = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return SKILLS;
    }
    return SKILLS.filter((skill) => skill.category === category);
  });

  readonly filteredCertifications = computed(() => {
    const category = this.selectedCertCategory();
    if (category === 'All') {
      return CERTIFICATIONS;
    }
    return CERTIFICATIONS.filter((cert) => cert.category === category);
  });

  selectCategory(category: SkillFilter): void {
    this.selectedCategory.set(category);
  }

  selectCertCategory(category: CertFilter): void {
    this.selectedCertCategory.set(category);
  }
}
