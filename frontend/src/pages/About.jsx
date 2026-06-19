import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeftIcon } from "lucide-react";

const CreatePage = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            back to notes
          </Link>

          <div className="card hover:shadow-lg transition-all duration-200 
    border-t-4 border-solid border-[#5e1d6e] bg-pink-200 p-4">
            <h1 className="card-title text-base-content">VEBOARD by Xura||Vexura</h1>
            <div>
            <p className="text-base-content/70 p-4">Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Corrupti nam doloribus vitae perspiciatis qui. Rem nam rerum, repellat consectetur magnam
              animi molestiae nostrum. Eius, voluptatum. Iusto corrupti mollitia nesciunt dolores. Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis ullam, labore officia, odio odit,
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquam natus commodi culpa quaerat hic architecto. Recusandae, eius cupiditate laboriosam, natus numquam quisquam iure minima
              veniam tempore, voluptatum eum beatae repudiandae.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi sint ducimus tenetur sit necessitatibus officiis saepe, corporis, magnam, a
              voluptate animi! Neque ex mollitia facere tempora nulla iusto dolor. Fuga!
              fugiat corrupti sit quasi magnam et nesciunt deserunt debitis eum officiis cum qui tempora! Asperiores, provident.</p>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
};

export default CreatePage;
