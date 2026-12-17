import { Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { CoverLetter } from '../models/CoverLetter';
import { ResumeVersion } from '../models/ResumeVersion';
import { AuthRequest } from '../middlewares/auth';
import { AppError } from '../middlewares/errorHandler';

export const getCoverLetters = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const filter: Record<string, unknown> = { userId: req.userId };
    if (typeof req.query.versionId === 'string' && mongoose.isValidObjectId(req.query.versionId)) {
      filter.versionId = req.query.versionId;
    }

    const coverLetters = await CoverLetter.find(filter).sort({ createdAt: -1 });
    res.json(coverLetters);
  } catch (err) {
    next(err);
  }
};

export const upsertCoverLetter = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { versionId, content } = req.body;

    if (!versionId || typeof versionId !== 'string' || !mongoose.isValidObjectId(versionId)) {
      throw new AppError('A valid versionId is required', 400);
    }
    if (!content || typeof content !== 'string' || !content.trim()) {
      throw new AppError('Cover letter content is required', 400);
    }

    const version = await ResumeVersion.findOne({ _id: versionId, userId: req.userId });
    if (!version) throw new AppError('Version not found', 404);

    const coverLetter = await CoverLetter.findOneAndUpdate(
      { versionId, userId: req.userId },
      { $set: { content: content.trim() } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json(coverLetter);
  } catch (err) {
    next(err);
  }
};

export const deleteCoverLetter = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid cover letter id', 400);
    }

    const coverLetter = await CoverLetter.findOneAndDelete({ _id: id, userId: req.userId });
    if (!coverLetter) throw new AppError('Cover letter not found', 404);

    res.json({ message: 'Cover letter deleted successfully' });
  } catch (err) {
    next(err);
  }
};
