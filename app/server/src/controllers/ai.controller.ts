import { Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { AuthRequest } from '../middlewares/auth';
import { fitResume, fitResumeA4 } from '../services/ai.service';
import { generateCoverLetter } from '../services/cover-letter.service';
import { Resume } from '../models/Resume';
import { AppError } from '../middlewares/errorHandler';

export const fitResumeHandler = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { resumeId, jobDescription, customInstructions, a4Optimized } = req.body;

    if (!resumeId || typeof resumeId !== 'string' || !mongoose.isValidObjectId(resumeId)) {
      throw new AppError('A valid resumeId is required', 400);
    }
    if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
      throw new AppError('Job description is required', 400);
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.userId });
    if (!resume) throw new AppError('Resume not found', 404);

    if (!resume.parsedContent || !resume.parsedContent.trim()) {
      throw new AppError('Resume has no content to optimize. Add resume content first.', 400);
    }

    const aiContent = a4Optimized
      ? await fitResumeA4(resume.parsedContent, jobDescription.trim(), customInstructions)
      : await fitResume(resume.parsedContent, jobDescription.trim(), customInstructions);

    res.json({ aiContent });
  } catch (err) {
    next(err);
  }
};

export const coverLetterHandler = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { resumeContent, jobDescription, company, jobTitle, style } = req.body;

    if (!resumeContent || typeof resumeContent !== 'string' || !resumeContent.trim()) {
      throw new AppError('Resume content is required', 400);
    }
    if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
      throw new AppError('Job description is required', 400);
    }
    if (!company || typeof company !== 'string' || !company.trim()) {
      throw new AppError('Company is required', 400);
    }
    if (!jobTitle || typeof jobTitle !== 'string' || !jobTitle.trim()) {
      throw new AppError('Job title is required', 400);
    }

    const content = await generateCoverLetter(
      resumeContent.trim(),
      jobDescription.trim(),
      company.trim(),
      jobTitle.trim(),
      style
    );

    res.json({ content });
  } catch (err) {
    next(err);
  }
};
