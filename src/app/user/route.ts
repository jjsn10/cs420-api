import { NextResponse } from 'next/server';
import { API_BASE_URL } from "@/lib/config";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      userName,
      email,
      phone,
      region,
      birthDate,
      password,
      verifyPassword,
      agreedToTermsOfUseDate,
      agreedToCookiePolicyDate,
      agreedToPrivacyPolicyDate,
      agreedToTextMessageDate
    } = body;

    // Validation
    if (
      !userName ||
      !email ||
      !phone ||
      !region ||
      !birthDate ||
      !password ||
      !verifyPassword
    ) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password !== verifyPassword) {
      return NextResponse.json(
        { message: 'Passwords do not match' },
        { status: 400 }
      );
    }

    // For now, simulate saving user
    /*const user = {
      userName,
      email,
      phone,
      region,
      birthDate,
      agreedToTermsOfUseDate,
      agreedToCookiePolicyDate,
      agreedToPrivacyPolicyDate,
      agreedToTextMessageDate,
      createdAt: new Date()
    };*/

    //console.log('User Created:', user);

    /*return new Response(null, {
      status: 200
    });*/
    const response = await fetch(`${API_BASE_URL}/user`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
    return NextResponse.json(
        { message: 'Failed to create user' },
        { status: response.status }
    );
    }

    return new Response(null, {
    status: 200
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}