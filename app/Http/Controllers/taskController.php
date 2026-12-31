<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use function Laravel\Prompts\search;

class taskController extends Controller
{
    public function index(Request $request): Response {
        $search = $request->string('search')->toString();
        $status = $request->string('status', 'all')->toString();
        $task = Task::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%");
                });
            })
            ->when($status === 'active', fn ($q) => $q->where('is_completed', false))
            ->when($status === 'completed', fn ($q) => $q->where('is_completed', true))
            ->orderBy('is_completed')
            ->orderBy('date')
            ->latest()
            ->get();

        return Inertia::render('Task/Index', [
            'task' => $task,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }
    public function store(Request $request): RedirectResponse {
        $validate = $request->validate([
            'title' => ['required', 'string', 'max:100'],
            'subject' => ['nullable', 'string', 'max:60'],
            'description' => ['string', 'max:150'],
            'date' => ['date'],
        ]);
        Task::create($validate);

        return redirect()->route('task.index')
            ->with('success', 'tugas berhasil ditambahkan');
    }
    public function update(Request $request, Task $task): RedirectResponse {
        $validate = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:100'],
            'subject' => ['sometimes', 'nullable', 'string', 'max:60'],
            'description' => ['sometimes','required', 'max:150'],
            'date' => ['sometimes', 'nullable', 'date'],
            'is_completed' => ['sometimes', 'boolean'],
        ]);
        $task->update($validate);
        return redirect()->route('task.index')
            ->with('succes', 'tugas berhasil diperbarui');
    }
    public function destroy(Task $task): RedirectResponse {
        $task->delete();
        return redirect()->route('task.index')
            ->with('success', 'data berhasil dihapus');
    }
}
