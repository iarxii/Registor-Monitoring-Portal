<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\Server;
use App\Http\Requests\StoreServerRequest;
use App\Http\Requests\UpdateServerRequest;

class ServerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $servers = Server::latest()->get();
        return response()->json($servers);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreServerRequest $request)
    {
        $server = Server::create($request->validated());

        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'created',
            'model_type' => Server::class,
            'model_id' => $server->id,
            'description' => 'Created server ' . $server->name,
        ]);

        return response()->json($server, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Server $server)
    {
        return response()->json($server);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateServerRequest $request, Server $server)
    {
        $server->update($request->validated());

        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'updated',
            'model_type' => Server::class,
            'model_id' => $server->id,
            'description' => 'Updated server ' . $server->name,
        ]);

        return response()->json($server);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Server $server)
    {
        $server->delete();

        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'deleted',
            'model_type' => Server::class,
            'model_id' => $server->id,
            'description' => 'Deleted server ' . $server->name,
        ]);

        return response()->json(null, 204);
    }
}
