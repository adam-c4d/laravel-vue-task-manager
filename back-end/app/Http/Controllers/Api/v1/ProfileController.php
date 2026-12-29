<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    public function update(Request $request)
    {
        $user = $request->user();

        $data = $request->validate([
            'name' => 'required|string|max:255',
            // ignore(): keeping your own email must not count as "already taken"
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($user)],
        ]);

        $user->update($data);

        return $user;
    }

    public function updatePassword(Request $request)
    {
        $data = $request->validate([
            // bail: stop at the first rule that fails
            'current_password' => 'bail|required|string|current_password',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = $request->user();
        $user->update(['password' => $data['password']]);

        // Log out every other device, but not this one
        $user->tokens()->whereKeyNot($user->currentAccessToken()->id)->delete();

        return response()->json(['message' => 'Password updated']);
    }

    public function destroy(Request $request)
    {
        $request->validate([
            'password' => 'bail|required|string|current_password',
        ]);

        $user = $request->user();
        $user->tokens()->delete();
        $user->delete(); // the database deletes their tasks too (cascadeOnDelete)

        return response()->noContent();
    }
}
