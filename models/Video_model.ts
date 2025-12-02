import mongoose, { Schema, model, models } from "mongoose";

export const VIDEO_DIMENSIONS = {
  WIDTH: 1080,
  HEIGHT: 1920,
};

export interface IVideo {
  id?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  controls?: boolean;
  transformation?: {
    width: number;
    height: number;
    quality: number;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
const videoSchema = new Schema<IVideo>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    videoUrl: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    controls: { type: Boolean, default: true },
    transformation: {
      width: { type: Number, default: VIDEO_DIMENSIONS.WIDTH },
      height: { type: Number, default: VIDEO_DIMENSIONS.HEIGHT },
      quality: { type: Number, min: 1, max: 100 },
    },
  },
  { timestamps: true }
);
const Video = models?.Video || model<IVideo>("Video", videoSchema);

export default Video;
