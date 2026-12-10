import type { z } from "zod";
import type { ModelDefinition, ModelInputSchemas, VideoModels } from "../shared/model";

/**
 * React Native file object format for file uploads.
 * This format is used by React Native's FormData to properly handle file uploads with MIME types.
 */
export interface ReactNativeFile {
  uri: string;
  type: string;
  name: string;
}

export type FileInput = File | Blob | ReadableStream | URL | string | ReactNativeFile;

export type InferModelInputs<T extends ModelDefinition> = T["name"] extends keyof ModelInputSchemas
  ? z.input<ModelInputSchemas[T["name"]]>
  : Record<string, never>;

/**
 * Model-specific input documentation for video models.
 */
export interface VideoModelInputs {
  /**
   * Text description to use for the generation.
   *
   * See our [Prompt Engineering](https://docs.platform.decart.ai/models/video/video-generation#prompt-engineering) guide for how to write prompt for Decart video models effectively.
   */
  prompt: string;
  /**
   * The data to use for generation (for image-to-video and video-to-video).
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  data?: FileInput;
}

/**
 * Model-specific input documentation for Lucy 2.1 video editing models.
 * Requires prompt (can be empty string). Optional reference_image can also be provided.
 */
export interface VideoEdit2Inputs {
  /**
   * Text prompt for the video editing. Send an empty string if you want no text prompt.
   *
   * See our [Prompt Engineering](https://docs.platform.decart.ai/models/video/video-generation#prompt-engineering) guide for how to write prompt for Decart video models effectively.
   */
  prompt: string;
  /**
   * Video file to process.
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  data: FileInput;
  /**
   * Optional reference image to guide what to add to the video.
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  reference_image?: FileInput;
}

/**
 * Model-specific input documentation for lucy-restyle-v2v.
 * Allows either prompt or reference_image (mutually exclusive).
 */
export interface VideoRestyleInputs {
  /**
   * Text description to use for the video editing.
   * Mutually exclusive with reference_image.
   */
  prompt?: string;
  /**
   * Reference image to transform into a prompt.
   * Mutually exclusive with prompt.
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  reference_image?: FileInput;
  /**
   * Video file to process.
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  data: FileInput;
}

/**
 * Default inputs for models that only require a prompt.
 */
export interface PromptInput {
  /**
   * Text description to use for the generation.
   */
  prompt: string;
}

/**
 * Conditional type that selects the appropriate model-specific input documentation based on the model type.
 * This allows different models to have field-specific documentation while maintaining type safety.
 * Specific models are checked first, then falls back to category-based selection.
 */
export type ModelSpecificInputs<T extends ModelDefinition> = T["name"] extends
  | "lucy-restyle-v2v"
  | "lucy-restyle-2"
  | "lucy-restyle-latest"
  ? VideoRestyleInputs
  : T["name"] extends
        | "lucy-2.1"
        | "lucy-2.5"
        | "lucy-2.6"
        | "lucy-vton-3.5"
        | "lucy-vton-3.6"
        | "lucy-latest"
        | "lucy-vton-latest"
    ? VideoEdit2Inputs
    : T["name"] extends VideoModels
      ? VideoModelInputs
      : PromptInput;

export interface ProcessInputs {
  /**
   * Random seed for reproducible results.
   *
   * Using the same seed with the same prompt and settings will produce the same output every time.
   * This is useful for testing, debugging, or when you want to recreate a specific result.
   *
   */
  seed?: number;
  /**
   * The output resolution to use for the generation.
   *
   * @default "720p"
   */
  resolution?: "480p" | "720p";
  /**
   * The output orientation to use for the generation.
   *
   * @default "landscape"
   */
  orientation?: "landscape" | "portrait";
  /**
   * The start frame image (for first-last-frame models).
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  start?: FileInput;
  /**
   * The end frame image (for first-last-frame models).
   * Can be a File, Blob, ReadableStream, URL, or string URL.
   */
  end?: FileInput;
  /**
   * Whether to enhance the prompt.
   *
   * @remarks
   * For best results, keep this `true` (default) to let Decart's AI enhance your prompts.
   * Only disable it if you need exact prompt control.
   *
   * @default true
   */
  enhance_prompt?: boolean;
}
