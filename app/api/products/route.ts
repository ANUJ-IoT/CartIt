import Product from "@/models/Product";
import connectToDatabase from "@/lib/mongodb";

export async function GET() {
  try {
    await connectToDatabase();
    const query = await Product.find();

    return Response.json(
      {
        success: true,
        message: "The product list is ready.",
        query,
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

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const product = await Product.create(body);

    return Response.json(
      {
        success: true,
        message: "Saved Successfully",
        product,
      },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}
