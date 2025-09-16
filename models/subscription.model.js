import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
   name: {
    type: String,
    required: [true, "Subscription name is required"],
    trim: true,
    minlength: [3, "Subscription name must be at least 3 characters long"],
    maxlength: [100, "Subscription name must be at most 100 characters long"]
   },

   price: {
    type: Number,
    required: [true, "Subscription price is required"],
    min: [0, "Subscription price must be at least 0"]
   },

   currency: {
    type: String,
    enum: ["USD", "EUR", "GBP", "AUD", "CAD", "NZD", "CHF", "JPY", "CNY", "RMB"],
    default: "USD"
   },

   frequency: {
    type: String,
    enum: ["daily","weekly","monthly","yearly"],
   },
   
   category: {
    type: String,
    enum: ["entertainment","health","fitness","education","business","technology","sports","music","travel","food","shopping","other"],
    required: [true, "Subscription category is required"],
    default: "entertainment"
   },
   
   paymentMethod: {
    type: String,
    required: [true, "Payment method is required"],
    trim: true
   },

   status: {
    type: String,
    enum: ["active","cancelled","expired"],
    default: "active"
   },

   startDate: {
    type: Date,
    required: [true, "Start date is required"],
    validate: {
        validator: function(v) {
            return v <= new Date();
        },
        message: "Start date must be in the past"
    }
   },

   renewalDate: {
    type: Date,
    validate: {
        validator: function(v) {
             // @ts-ignore - Tell TypeScript to ignore the next line for checking
            return v > this.startDate;
        },
        message: "Renewal date must be after start date"
    }
},

   user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User is required"],
    index: true
   },
   
},
{
    timestamps: true
}
);

subscriptionSchema.pre('save', function(next) {
   if(!this.renewalDate){
    const renewalPeriods = {
        daily: 1,
        weekly: 7,
        monthly: 30,
        yearly: 365
    };
    this.renewalDate = new Date(this.startDate);
    this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
   }

 if(this.renewalDate < new Date()){
    this.status = "expired";
 }

   next();
});


const Subscription = mongoose.model("Subscription",subscriptionSchema);

export default Subscription;
