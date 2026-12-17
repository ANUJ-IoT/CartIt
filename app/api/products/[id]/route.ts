import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectToDatabase();
    const { id } = await params;

    const product = await Product.findById(id);

    if (!product) {
      return Response.json(
        { success: false, message: "No product found." },
        { status: 404 },
      );
    }

    return Response.json(
      {
        success: true,
        message: "Successfull",
        product,
      },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const body = await request.json();

    const product = await Product.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return Response.json(
        { success: false, message: "Product not found." },
        { status: 404 },
      );
    }

    return Response.json(
      { success: true, message: "Update Successfull." },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectToDatabase();
    const { id } = await params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return Response.json(
        { success: false, message: "No product found." },
        { status: 404 },
      );
    }

    return Response.json(
      { sucess: true, message: "Deleted sucessfull." },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}
