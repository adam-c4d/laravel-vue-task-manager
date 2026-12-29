<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\TaskRequest;
use App\Http\Resources\TaskResource;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $tasks = $request->user()->tasks()->latest('id')->paginate(10);
        $pending = $request->user()->tasks()->where('status', 'pending')->count();

        // Adds "pending" next to "total" in the meta part of the answer
        return TaskResource::collection($tasks)->additional(['meta' => ['pending' => $pending]]);
    }

    public function store(TaskRequest $request)
    {
        $task = $request->user()->tasks()->create($request->validated());

        return new TaskResource($task);
    }

    public function show(Request $request, string $id)
    {
        return new TaskResource($request->user()->tasks()->findOrFail($id));
    }

    public function update(TaskRequest $request, string $id)
    {
        $task = $request->user()->tasks()->findOrFail($id);
        $task->update($request->validated());

        return new TaskResource($task);
    }

    public function destroy(Request $request, string $id)
    {
        $request->user()->tasks()->findOrFail($id)->delete();

        return response()->noContent();
    }
}
