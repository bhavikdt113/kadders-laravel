<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

/**
 * Class ContactSubmittedMail
 *
 * @package App\Mail
 */
class ContactSubmittedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public array $contactData;

    /**
     * Create a new message instance.
     */
    public function __construct(array $contactData)
    {
        $this->contactData = $contactData;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Thanks for contacting us')
            ->view('frontend.emails.contact_submitted')
            ->with('data', $this->contactData);
    }
}
