<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function auditLogs(Request $request)
    {
        $this->authorizeAdmin();

        $logs = AuditLog::with('user')->latest()->paginate(20);

        return Inertia::render('Admin/AuditLogs', [
            'logs' => $logs,
        ]);
    }

    public function users()
    {
        $this->authorizeAdmin();

        $users = User::latest()->paginate(20);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function updateUserRole(Request $request, User $user)
    {
        $this->authorizeAdmin();

        $request->validate(['role' => 'required|in:user,admin']);

        $permissions = $user->permissions ?? [];
        if ($request->role === 'admin') {
            $permissions = array_values(array_unique(array_merge($permissions, ['admin'])));
        } else {
            $permissions = array_values(array_filter($permissions, fn ($permission) => $permission !== 'admin'));
        }

        $user->update(['permissions' => $permissions]);

        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'updated_role',
            'model_type' => User::class,
            'model_id' => $user->id,
            'description' => 'Updated role for ' . $user->email,
            'metadata' => ['role' => $request->role],
        ]);

        return response()->json(['success' => true, 'role' => $request->role]);
    }

    private function authorizeAdmin(): void
    {
        abort_unless(auth()->check() && (auth()->user()->role === 'admin' || in_array('admin', (array) (auth()->user()->permissions ?? []), true)), 403);
    }
}
