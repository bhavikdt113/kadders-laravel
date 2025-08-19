<?php

namespace App\Jobs;

use App\Mail\ContactSubmittedMail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

/**
 * Class SendContactMailJob
 *
 * @package App\Jobs
 */
class SendContactMailJob implements ShouldQueue
{
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    protected array $contactData;

    public function __construct(array $contactData)
    {
        $this->contactData = $contactData;
    }

    public function handle(): void
    {
        Mail::to($this->contactData['email'])->send(new ContactSubmittedMail($this->contactData));
    }
}
