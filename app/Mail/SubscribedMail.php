<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

/**
 * Class SubscribedMail
 *
 * @package App\Mail
 */
class SubscribedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public string $email;

    public function __construct(string $email)
    {
        $this->email = $email;
    }

    public function build()
    {
        return $this->subject('Thanks for subscribing')
            ->view('frontend.emails.subscribed')
            ->with('email', $this->email);
    }
}
