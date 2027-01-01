import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "../../lib/connectDB";
import ImageDB from "../../lib/models/imageSchema";
import VideoDB from "../../lib/models/videoSchema";
import ProgrammingDB from "../../lib/models/programmingSchema";

/**
 * @route GET /api/item/:id
 * Get a single item by _id or dataFancybox from any collection (images, videos, programming)
 *
 * Examples:
 * - /api/item/6742d08a0803698006a31357 (fetch by _id)
 * - /api/item/world-in-union--key-art-background-animation (fetch by dataFancybox)
 */
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    // Check if it's a valid MongoDB ObjectId
    const isObjectId = mongoose.Types.ObjectId.isValid(id) && /^[0-9a-fA-F]{24}$/.test(id);

    let item = null;

    if (isObjectId) {
      // Search by _id across all collections
      const [imageResult, videoResult, programmingResult] = await Promise.all([ImageDB.findById(id), VideoDB.findById(id), ProgrammingDB.findById(id)]);

      item = imageResult || videoResult || programmingResult;
    } else {
      // Search by dataFancybox across all collections
      const [imageResult, videoResult, programmingResult] = await Promise.all([
        ImageDB.findOne({ dataFancybox: id }),
        VideoDB.findOne({ dataFancybox: id }),
        ProgrammingDB.findOne({ dataFancybox: id }),
      ]);

      item = imageResult || videoResult || programmingResult;
    }

    if (!item) {
      return NextResponse.json(
        {
          isStatusOK: false,
          error: "Not Found",
          message: `Item not found with ${isObjectId ? "ID" : "dataFancybox"}: ${id}`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      isStatusOK: true,
      contentData: item,
    });
  } catch (error) {
    return NextResponse.json(
      {
        isStatusOK: false,
        error: "Server error",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
